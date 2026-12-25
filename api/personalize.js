module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST istekleri desteklenmektedir.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY ortam değişkeni Vercel ayarlarında tanımlı değil.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const {
      mode = 'intel',
      activeLayers = [],
      highlights = [],
      stats = {}
    } = body;

    let prompt = '';

    if (mode === 'goodnews') {
      const itemsText = highlights
        .slice(0, 15)
        .map((h, i) => `${i + 1}. [${h.category || 'Gelişme'}] ${h.title} (${h.location || 'Dünya'}): ${h.description || ''}`)
        .join('\n');

      prompt = `Sen küresel bilim, çevre, sağlık, temiz enerji ve insani kalkınma alanlarında uzman bir editörsün.
Aşağıdaki güncel küresel iyi haberler akışını inceleyerek Türkçe olarak "Günün İyi Haberleri Küresel Brifingi" hazırla.

Haber Akışı:
${itemsText || 'Dünya genelinde temiz enerji, biyoçeşitlilik koruma, tıbbi atılımlar ve eğitim erişiminde pozitif gelişmeler izlenmektedir.'}

Brifing Formatı:
- **Günün Öne Çıkan Pozitif Trendi** (2-3 cümle)
- **Bilim, Çevre ve İnsani Atılımlar** (Madde işaretleriyle 4-5 somut özet)
- **Geleceğe Dair Umut Verici Çıkarım** (Kısa kapanış)
Dil akıcı, güvenilir ve ilham verici olsun.`;
    } else {
      const layersText = activeLayers.length
        ? activeLayers.join(', ')
        : 'Genel Küresel Durum';
      const highlightsText = highlights
        .slice(0, 18)
        .map((h, i) => `${i + 1}. [${h.layer || h.category || 'Olay'}] ${h.title} (${h.severity || 'Orta'})`)
        .join('\n');

      prompt = `Sen World Monitor Küresel Durumsal Farkındalık Merkezi'nin baş stratejik istihbarat direktörüsün.
Kullanıcının haritada şu an aktif tuttuğu katmanlara ve canlı olay akışına göre kapsamlı, operasyonel bir Türkçe Küresel Brifing hazırla.

Aktif Katmanlar: ${layersText}
Toplam Görüntülenen Kayıt Sayısı: ${stats.totalMarkers || 0}
Öne Çıkan Canlı Olaylar:
${highlightsText || 'Aktif katmanlardan gelen standart küresel telemetri akışı izlenmektedir.'}

Lütfen şu yapıda rapor sun:
1. **Yönetici Özeti (Executive Summary)** — Aktif katmanların işaret ettiği ana küresel tablo
2. **Kritik Sıcak Bölgeler & Altyapı Riskleri** — Çatışma, doğal afet, enerji/kablo/su yolu veya siber eksenli bağlantılar
3. **Önümüzdeki 24 Saat İçin İzleme Öncelikleri** — 3 net madde
Sadece Türkçe yaz, gereksiz giriş cümlelerinden kaçın, net ve analitik ol.`;
    }

    const candidateModels = [
      'gemini-2.5-flash',
      'gemini-3.5-flash-lite',
      'gemini-2.0-flash'
    ];

    let briefing = null;
    let usedModel = null;
    let lastError = null;

    for (const modelName of candidateModels) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8500);

      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: prompt }]
              }
            ],
            generationConfig: {
              temperature: 0.45,
              maxOutputTokens: 1400
            }
          }),
          signal: controller.signal
        });

        clearTimeout(timeout);

        if (response.ok) {
          const data = await response.json();
          const text = data?.candidates?.[0]?.content?.parts
            ?.map((p) => p.text || '')
            .join('\n')
            .trim();

          if (text) {
            briefing = text;
            usedModel = modelName;
            break;
          }
        } else {
          const errBody = await response.text();
          lastError = `${modelName} (${response.status}): ${errBody}`;
          if (response.status === 401 || response.status === 403) {
            break;
          }
        }
      } catch (e) {
        clearTimeout(timeout);
        lastError = `${modelName}: ${e.message}`;
      }
    }

    if (!briefing) {
      return res.status(502).json({
        error: `Gemini API brifing üretemedi: ${lastError || 'Bilinmeyen hata'}`
      });
    }

    return res.status(200).json({
      briefing,
      model: usedModel,
      mode,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({
      error: `Brifing oluşturulurken hata: ${err.message}`
    });
  }
};