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

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'GROQ_API_KEY ortam değişkeni Vercel ayarlarında tanımlı değil.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { type = 'event', data = {} } = body;

    let systemPrompt =
      'Sen küresel açık kaynak istihbaratı (OSINT), havacılık (ADS-B), denizcilik (AIS) ve jeopolitik risk konularında uzman bir baş analistsin. Yanıtlarını daima net, yapılandırılmış, profesyonel Türkçe ile ve kısa başlıklar halinde ver.';

    let userPrompt = '';

    if (type === 'flight') {
      const squawkAlert =
        data.squawk === '7700'
          ? 'KRİTİK UYARI: SQUAWK 7700 (Genel Acil Durum)'
          : data.squawk === '7600'
          ? 'UYARI: SQUAWK 7600 (Telsiz Haberleşme Arızası)'
          : data.squawk === '7500'
          ? 'KRİTİK UYARI: SQUAWK 7500 (Yasadışı Müdahale / Kaçırma)'
          : 'Normal Transponder Durumu';

      userPrompt = `Aşağıdaki canlı uçuş telemetri verisini derinlemesine analiz et:
- Çağrı Kodu (Callsign): ${data.callsign || 'Bilinmiyor'}
- ICAO24 Hex: ${data.icao24 || 'Bilinmiyor'}
- Tescil Ülkesi: ${data.origin_country || 'Bilinmiyor'}
- Konum: ${data.lat}, ${data.lon}
- Barometrik İrtifa: ${data.baro_alt_ft || 0} ft (${data.baro_alt_m || 0} m)
- Geometrik İrtifa: ${data.geo_alt_ft || 0} ft (${data.geo_alt_m || 0} m)
- Yer Hızı: ${data.speed_knots || 0} knot (${data.speed_kmh || 0} km/s)
- Dikey Hız: ${data.vertical_rate_ms || 0} m/s (${data.vertical_rate_fpm || 0} ft/dk)
- Rota / Yön: ${data.true_track || 0}°
- Squawk: ${data.squawk || 'Yok'} (${squawkAlert})
- Konum Kaynağı: ${data.source_label || 'ADS-B'}

Lütfen şu başlıklarda analiz üret:
1. **Uçuş Profili & Operatör Tahmini** (Callsign ve ICAO24 bazlı muhtemel görev/havayolu tipi)
2. **Telemetri & Uçuş Fazı Değerlendirmesi** (İrtifa, hız, tırmanış/alçalış profili ve baro-geo farkı)
3. **Bölgesel Hava Sahası & Güvenlik Notu** (Bulunduğu koordinatların jeopolitik/hava koridoru önemi ve Squawk durumu)`;
    } else if (type === 'ship') {
      userPrompt = `Aşağıdaki canlı AIS denizcilik radar verisini analiz et:
- Gemi Adı: ${data.name || 'Bilinmiyor'}
- MMSI: ${data.mmsi || 'Bilinmiyor'} | IMO: ${data.imo || 'Bilinmiyor'}
- Gemi Tipi: ${data.type || 'Bilinmiyor'}
- Bayrak: ${data.flag || 'Bilinmiyor'}
- Konum: ${data.lat}, ${data.lon}
- Hız (SOG): ${data.sog || 0} knot (${((data.sog || 0) * 1.852).toFixed(1)} km/s)
- Rota (COG): ${data.cog || 0}° | Baş Açısı (Heading): ${data.heading || 0}°
- Seyir Durumu: ${data.status || 'Bilinmiyor'}

Lütfen şu başlıklarda analiz üret:
1. **Gemi Sınıfı & Lojistik Rolü**
2. **Seyir Telemetrisi & Manevra Analizi** (SOG, COG-Heading sapması, akıntı/demirleme durumu)
3. **Deniz Koridoru & Stratejik Risk Değerlendirmesi** (Bulunduğu su yolu/boğaz güvenliği, yaptırım veya tıkanıklık riski)`;
    } else if (type === 'goodnews') {
      userPrompt = `Aşağıdaki olumlu küresel gelişmeyi analiz et:
- Başlık: ${data.title || 'Bilinmiyor'}
- Kategori: ${data.category || 'Küresel Gelişme'}
- Konum: ${data.location || `${data.lat}, ${data.lon}`}
- Özet: ${data.description || 'Detay yok'}
- Kaynak: ${data.source || 'Açık Kaynak'}

Lütfen şu başlıklarda kısa ve umut verici bir etki analizi yaz:
1. **Gelişmenin Önemi**
2. **Küresel / Bölgesel Pozitif Etki**
3. **Orta Vadeli Beklenti**`;
    } else {
      userPrompt = `Aşağıdaki küresel istihbarat olayını / tesisini analiz et:
- Başlık: ${data.title || 'Bilinmiyor'}
- Katman / Tür: ${data.category || data.layer || 'İstihbarat'}
- Önem / Şiddet: ${data.severity || 'Orta'}
- Konum: ${data.lat}, ${data.lon} (${data.location || 'Küresel'})
- Açıklama: ${data.description || 'Ek veri yok'}
- Kaynak: ${data.source || 'OSINT'}

Lütfen şu başlıklarda hızlı taktik istihbarat analizi üret:
1. **Durum Özeti & Stratejik Anlam**
2. **Olası Bölgesel ve Küresel Etkiler** (Lojistik, enerji, güvenlik veya piyasa etkisi)
3. **İzleme Önceliği & Risk Seviyesi**`;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.35,
        max_tokens: 1200
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!groqResponse.ok) {
      const errText = await groqResponse.text();
      return res.status(groqResponse.status).json({
        error: `Groq API hatası (${groqResponse.status}): ${errText}`
      });
    }

    const result = await groqResponse.json();
    const analysis =
      result?.choices?.[0]?.message?.content ||
      'Analiz metni oluşturulamadı.';

    return res.status(200).json({
      analysis,
      model: 'openai/gpt-oss-120b',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({
      error: `Analiz sırasında hata oluştu: ${err.message}`
    });
  }
};