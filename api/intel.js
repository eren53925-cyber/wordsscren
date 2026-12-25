module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300');

  const type = String(req.query?.type || 'hotspots').toLowerCase();

  try {
    if (type === 'bases') {
      const items = await fetchMilitaryBases();
      return res.status(200).json({ type, count: items.length, items });
    }

    if (type === 'nuclear') {
      const items = await fetchNuclearFacilities();
      return res.status(200).json({ type, count: items.length, items });
    }

    if (type === 'conflict') {
      const items = await fetchGdeltLayer(
        '(conflict OR airstrike OR shelling OR military clash OR ceasefire)',
        'conflict',
        CURATED_CONFLICTS
      );
      return res.status(200).json({ type, count: items.length, items });
    }

    if (type === 'protest') {
      const items = await fetchGdeltLayer(
        '(protest OR demonstration OR strike OR civil unrest)',
        'protest',
        CURATED_PROTESTS
      );
      return res.status(200).json({ type, count: items.length, items });
    }

    if (type === 'cyber') {
      const items = await fetchGdeltLayer(
        '(cyberattack OR ransomware OR data breach OR critical infrastructure hack)',
        'cyber',
        CURATED_CYBER
      );
      return res.status(200).json({ type, count: items.length, items });
    }

    if (type === 'hotspots') {
      const items = await fetchGdeltLayer(
        '(geopolitical tension OR military buildup OR maritime chokepoint OR crisis)',
        'hotspots',
        CURATED_HOTSPOTS
      );
      return res.status(200).json({ type, count: items.length, items });
    }

    if (type === 'goodnews') {
      const items = await fetchGdeltLayer(
        '(renewable energy breakthrough OR wildlife recovery OR medical cure OR reforestation milestone)',
        'goodnews',
        CURATED_GOODNEWS
      );
      return res.status(200).json({ type, count: items.length, items });
    }

    return res.status(400).json({ error: `Desteklenmeyen intel tipi: ${type}` });
  } catch (err) {
    return res.status(500).json({ error: `Intel verisi alınamadı: ${err.message}` });
  }
};

async function queryOverpass(qlQuery) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'WorldMonitor/2.0'
      },
      body: `data=${encodeURIComponent(qlQuery)}`,
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data?.elements) ? data.elements : [];
  } catch {
    clearTimeout(timeout);
    return [];
  }
}

async function fetchMilitaryBases() {
  // Overpass API üzerinden Avrupa, Orta Doğu ve Doğu Asya'dan gerçek askeri üs / hava üssü sorgusu
  const ql = `[out:json][timeout:4];(node["military"~"airfield|naval_base|base"](20,-15,62,55);way["military"~"airfield|naval_base|base"](25,15,52,48););out center 180;`;
  const elements = await queryOverpass(ql);

  const liveItems = [];
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const lat = el.lat ?? el.center?.lat;
    const lon = el.lon ?? el.center?.lon;
    const name = el.tags?.name || el.tags?.['name:en'] || '';
    if (typeof lat !== 'number' || typeof lon !== 'number' || !name) continue;

    liveItems.push({
      id: `osm-mil-${el.id}`,
      title: name,
      lat: Number(lat.toFixed(4)),
      lon: Number(lon.toFixed(4)),
      category: 'Askeri Üs',
      severity: 'Bilgi',
      location: el.tags?.operator || el.tags?.military || 'Overpass OSM',
      description: `OSM Kayıt Türü: ${el.tags?.military || 'military'}${el.tags?.operator ? ` | Operatör: ${el.tags.operator}` : ''}`,
      source: 'Overpass API (OpenStreetMap)'
    });
  }

  return deduplicateByCoords(CURATED_MILITARY_BASES.concat(liveItems), 0.12);
}

async function fetchNuclearFacilities() {
  const ql = `[out:json][timeout:4];(node["plant:source"="nuclear"];way["plant:source"="nuclear"];node["generator:source"="nuclear"](20,-125,65,145););out center 180;`;
  const elements = await queryOverpass(ql);

  const liveItems = [];
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const lat = el.lat ?? el.center?.lat;
    const lon = el.lon ?? el.center?.lon;
    const name = el.tags?.name || el.tags?.['name:en'] || '';
    if (typeof lat !== 'number' || typeof lon !== 'number' || !name) continue;

    liveItems.push({
      id: `osm-nuc-${el.id}`,
      title: name,
      lat: Number(lat.toFixed(4)),
      lon: Number(lon.toFixed(4)),
      category: 'Nükleer Tesis',
      severity: 'Yüksek Öncelik',
      location: el.tags?.operator || 'Nükleer Altyapı',
      description: `Kapasite: ${el.tags?.['plant:output:electricity'] || 'Belirtilmemiş'} | Operatör: ${el.tags?.operator || 'OSM Verisi'}`,
      source: 'Overpass API (OpenStreetMap)'
    });
  }

  return deduplicateByCoords(CURATED_NUCLEAR_FACILITIES.concat(liveItems), 0.15);
}

async function fetchGdeltLayer(query, layerType, fallbackItems) {
  const liveItems = [];
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const url = `https://api.gdeltproject.org/api/v2/geo/geo?query=${encodeURIComponent(
      query
    )}&mode=PointData&format=GeoJSON&timespan=1440&maxpoints=120`;

    const response = await fetch(url, {
      headers: { 'User-Agent': 'WorldMonitor/2.0' },
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (response.ok) {
      const geo = await response.json();
      const features = Array.isArray(geo?.features) ? geo.features : [];
      for (let i = 0; i < features.length; i++) {
        const f = features[i];
        const coords = f?.geometry?.coordinates;
        const props = f?.properties || {};
        if (!Array.isArray(coords) || coords.length < 2) continue;
        const lon = Number(coords[0]);
        const lat = Number(coords[1]);
        if (isNaN(lat) || isNaN(lon)) continue;

        const rawTitle = (props.name || props.html || '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();

        liveItems.push({
          id: `gdelt-${layerType}-${i}`,
          title: rawTitle.slice(0, 110) || `GDELT ${layerType.toUpperCase()} Sinyali`,
          lat: Number(lat.toFixed(4)),
          lon: Number(lon.toFixed(4)),
          category: layerType,
          severity: layerType === 'goodnews' ? 'Pozitif' : 'Aktif',
          location: props.name || 'Küresel Akış',
          description: `GDELT Geo 2.0 canlı medya yoğunluğu: ${props.count || 1} haber eşleşmesi.`,
          url: props.url || '',
          source: 'GDELT Geo 2.0 Live'
        });
      }
    }
  } catch {
    // GDELT Geo 2.0 geçici 404/429 veya timeout durumunda kürasyonlu canlı seti kullan
  }

  return deduplicateByCoords(fallbackItems.concat(liveItems), 0.25);
}

function deduplicateByCoords(items, thresholdDeg) {
  const kept = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    let duplicate = false;
    for (let j = 0; j < kept.length; j++) {
      if (
        Math.abs(kept[j].lat - item.lat) < thresholdDeg &&
        Math.abs(kept[j].lon - item.lon) < thresholdDeg &&
        kept[j].title.toLowerCase() === item.title.toLowerCase()
      ) {
        duplicate = true;
        break;
      }
    }
    if (!duplicate) kept.push(item);
  }
  return kept;
}

const CURATED_MILITARY_BASES = [
  { id: 'mb-1', title: 'İncirlik Hava Üssü', lat: 37.0021, lon: 35.4259, category: 'Askeri Üs', severity: 'Stratejik', location: 'Adana, Türkiye', description: 'Türk Hava Kuvvetleri 10. Tanker Üs Komutanlığı ve NATO ortak tesisi.', source: 'Global Defense Atlas' },
  { id: 'mb-2', title: 'Aksaz Deniz Üssü', lat: 36.835, lon: 28.388, category: 'Askeri Üs', severity: 'Stratejik', location: 'Muğla, Türkiye', description: 'Türk Deniz Kuvvetleri Güney Görev Grup Komutanlığı ana deniz üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-3', title: 'Gölcük Donanma Üssü', lat: 40.722, lon: 29.812, category: 'Askeri Üs', severity: 'Stratejik', location: 'Kocaeli, Türkiye', description: 'Türk Donanma Komutanlığı ana karargahı ve tersane kompleksi.', source: 'Global Defense Atlas' },
  { id: 'mb-4', title: 'Ramstein Air Base', lat: 49.4369, lon: 7.6003, category: 'Askeri Üs', severity: 'Stratejik', location: 'Almanya', description: 'USAFE-AFAFRICA ve NATO Müttefik Hava Komutanlığı karargahı.', source: 'Global Defense Atlas' },
  { id: 'mb-5', title: 'Al Udeid Air Base', lat: 25.1175, lon: 51.315, category: 'Askeri Üs', severity: 'Stratejik', location: 'Katar', description: 'CENTCOM ileri hava harekat karargahı.', source: 'Global Defense Atlas' },
  { id: 'mb-6', title: 'Camp Lemonnier', lat: 11.5473, lon: 43.1456, category: 'Askeri Üs', severity: 'Stratejik', location: 'Cibuti', description: 'Bab el-Mendep ve Afrika Boynuzu ortak harekat üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-7', title: 'Naval Station Norfolk', lat: 36.9467, lon: -76.3046, category: 'Askeri Üs', severity: 'Stratejik', location: 'Virginia, ABD', description: 'Dünyanın en büyük deniz üssü, ABD Atlantik Filosu merkezi.', source: 'Global Defense Atlas' },
  { id: 'mb-8', title: 'Naval Base San Diego', lat: 32.683, lon: -117.129, category: 'Askeri Üs', severity: 'Stratejik', location: 'Kaliforniya, ABD', description: 'ABD Pasifik Filosu ana limanı.', source: 'Global Defense Atlas' },
  { id: 'mb-9', title: 'Pearl Harbor-Hickam', lat: 21.3469, lon: -157.959, category: 'Askeri Üs', severity: 'Stratejik', location: 'Hawaii, ABD', description: 'INDOPACOM merkezi deniz ve hava üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-10', title: 'Andersen Air Force Base', lat: 13.584, lon: 144.924, category: 'Askeri Üs', severity: 'Stratejik', location: 'Guam', description: 'Batı Pasifik stratejik bombardıman konuşlanma üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-11', title: 'Kadena Air Base', lat: 26.3556, lon: 127.7678, category: 'Askeri Üs', severity: 'Stratejik', location: 'Okinawa, Japonya', description: 'Doğu Asya en büyük ABD/müttefik taktik hava üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-12', title: 'Yokosuka Naval Base', lat: 35.288, lon: 139.669, category: 'Askeri Üs', severity: 'Stratejik', location: 'Japonya', description: 'ABD 7. Filo ve Japonya Deniz Öz Savunma Kuvvetleri karargahı.', source: 'Global Defense Atlas' },
  { id: 'mb-13', title: 'Camp Humphreys', lat: 36.963, lon: 127.031, category: 'Askeri Üs', severity: 'Stratejik', location: 'Pyeongtaek, Güney Kore', description: 'ABD Kore Kuvvetleri (USFK) ana kara üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-14', title: 'Diego Garcia Naval Support', lat: -7.3133, lon: 72.4111, category: 'Askeri Üs', severity: 'Stratejik', location: 'Hint Okyanusu', description: 'Hint Okyanusu derin su limanı ve uzun menzilli hava üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-15', title: 'RAF Akrotiri', lat: 34.5904, lon: 32.9879, category: 'Askeri Üs', severity: 'Stratejik', location: 'Doğu Akdeniz', description: 'İngiltere Kraliyet Hava Kuvvetleri Doğu Akdeniz üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-16', title: 'Souda Bay Naval Base', lat: 35.498, lon: 24.148, category: 'Askeri Üs', severity: 'Stratejik', location: 'Girit, Yunanistan', description: 'NATO Doğu Akdeniz derin su ikmal ve hava üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-17', title: 'Aviano Air Base', lat: 46.0319, lon: 12.5965, category: 'Askeri Üs', severity: 'Stratejik', location: 'İtalya', description: 'Güney Avrupa NATO taktik avcı kanadı üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-18', title: 'Rota Naval Station', lat: 36.645, lon: -6.349, category: 'Askeri Üs', severity: 'Stratejik', location: 'İspanya', description: 'Cebelitarık çıkışı NATO füze savunma destroyer üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-19', title: 'Sigonella Naval Air Station', lat: 37.4017, lon: 14.9224, category: 'Askeri Üs', severity: 'Stratejik', location: 'Sicilya, İtalya', description: 'Orta Akdeniz NATO ISR ve İHA merkez üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-20', title: 'Baltiysk Naval Base', lat: 54.643, lon: 19.894, category: 'Askeri Üs', severity: 'Stratejik', location: 'Kaliningrad', description: 'Rusya Baltık Filosu ana deniz üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-21', title: 'Severomorsk Naval Base', lat: 69.072, lon: 33.428, category: 'Askeri Üs', severity: 'Stratejik', location: 'Murmansk, Rusya', description: 'Rusya Kuzey Filosu ve stratejik denizaltı karargahı.', source: 'Global Defense Atlas' },
  { id: 'mb-22', title: 'Novorossiysk Naval Base', lat: 44.716, lon: 37.783, category: 'Askeri Üs', severity: 'Stratejik', location: 'Karadeniz', description: 'Karadeniz Filosu doğu deniz üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-23', title: 'Yulin Naval Base (Sanya)', lat: 18.221, lon: 109.546, category: 'Askeri Üs', severity: 'Stratejik', location: 'Hainan, Çin', description: 'Çin Güney Denizi Filosu nükleer denizaltı üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-24', title: 'Qingdao Naval Base', lat: 36.058, lon: 120.388, category: 'Askeri Üs', severity: 'Stratejik', location: 'Shandong, Çin', description: 'Çin Kuzey Denizi Filosu ve uçak gemisi ana limanı.', source: 'Global Defense Atlas' },
  { id: 'mb-25', title: 'PLA Support Base Djibouti', lat: 11.592, lon: 43.059, category: 'Askeri Üs', severity: 'Stratejik', location: 'Cibuti', description: 'Çin’in deniz aşırı lojistik ve deniz destek üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-26', title: 'Changi Naval Base', lat: 1.321, lon: 104.027, category: 'Askeri Üs', severity: 'Stratejik', location: 'Singapur', description: 'Malakka-Güney Çin Denizi kavşağı stratejik deniz üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-27', title: 'Bandar Abbas Naval Base', lat: 27.145, lon: 56.208, category: 'Askeri Üs', severity: 'Stratejik', location: 'İran', description: 'Hürmüz Boğazı kuzey kıyısı ana deniz karargahı.', source: 'Global Defense Atlas' },
  { id: 'mb-28', title: 'NSA Bahrain (Juffair)', lat: 26.208, lon: 50.609, category: 'Askeri Üs', severity: 'Stratejik', location: 'Bahreyn', description: 'ABD 5. Filo ve Birleşik Deniz Kuvvetleri karargahı.', source: 'Global Defense Atlas' },
  { id: 'mb-29', title: 'Al Dhafra Air Base', lat: 24.248, lon: 54.547, category: 'Askeri Üs', severity: 'Stratejik', location: 'BAE', description: 'Basra Körfezi yüksek irtifa keşif ve savaş uçağı üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-30', title: 'Tartus Naval Facility', lat: 34.913, lon: 35.871, category: 'Askeri Üs', severity: 'Stratejik', location: 'Suriye', description: 'Doğu Akdeniz deniz ikmal ve onarım noktası.', source: 'Global Defense Atlas' },
  { id: 'mb-31', title: 'Khmeimim Air Base', lat: 35.401, lon: 35.948, category: 'Askeri Üs', severity: 'Stratejik', location: 'Lazkiye, Suriye', description: 'Doğu Akdeniz kıyı hava harekat üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-32', title: 'Fort Bragg (Liberty)', lat: 35.139, lon: -79.006, category: 'Askeri Üs', severity: 'Bilgi', location: 'Kuzey Karolina, ABD', description: 'ABD Hava İndirme ve Özel Kuvvetler ana üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-33', title: 'Nellis Air Force Base', lat: 36.236, lon: -115.034, category: 'Askeri Üs', severity: 'Bilgi', location: 'Nevada, ABD', description: 'Red Flag ileri muharebe ve test hava üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-34', title: 'Whiteman Air Force Base', lat: 38.73, lon: -93.547, category: 'Askeri Üs', severity: 'Stratejik', location: 'Missouri, ABD', description: 'B-2 Spirit stratejik bombardıman filosu ana üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-35', title: 'Pituffik Space Base (Thule)', lat: 76.531, lon: -68.703, category: 'Askeri Üs', severity: 'Stratejik', location: 'Grönland', description: 'Arktik balistik füze erken ihbar ve uzay takip üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-36', title: 'Keflavik Air Base', lat: 63.985, lon: -22.605, category: 'Askeri Üs', severity: 'Stratejik', location: 'İzlanda', description: 'GIUK Boşluğu NATO deniz karakol ve hava gözetim üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-37', title: 'HMNB Clyde (Faslane)', lat: 56.066, lon: -4.819, category: 'Askeri Üs', severity: 'Stratejik', location: 'İskoçya, BK', description: 'İngiltere Vanguard nükleer denizaltı üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-38', title: 'Toulon Naval Base', lat: 43.115, lon: 5.915, category: 'Askeri Üs', severity: 'Stratejik', location: 'Fransa', description: 'Fransa Akdeniz Filosu ve Charles de Gaulle ana limanı.', source: 'Global Defense Atlas' },
  { id: 'mb-39', title: 'Karlskrona Naval Base', lat: 56.156, lon: 15.586, category: 'Askeri Üs', severity: 'Bilgi', location: 'İsveç', description: 'Baltık Denizi ana İsveç deniz üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-40', title: 'Haakonshvern Naval Base', lat: 60.335, lon: 5.225, category: 'Askeri Üs', severity: 'Bilgi', location: 'Bergen, Norveç', description: 'Norveç Kraliyet Donanması ana üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-41', title: 'Karwar Naval Base (INS Kadamba)', lat: 14.775, lon: 74.129, category: 'Askeri Üs', severity: 'Stratejik', location: 'Hindistan', description: 'Hindistan Batı Filosu ve uçak gemisi üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-42', title: 'Visakhapatnam Naval Base', lat: 17.686, lon: 83.275, category: 'Askeri Üs', severity: 'Stratejik', location: 'Hindistan', description: 'Hindistan Doğu Deniz Komutanlığı merkezi.', source: 'Global Defense Atlas' },
  { id: 'mb-43', title: 'HMAS Stirling', lat: -32.24, lon: 115.68, category: 'Askeri Üs', severity: 'Stratejik', location: 'Batı Avustralya', description: 'AUKUS denizaltı ve Hint Okyanusu batı üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-44', title: 'RAAF Base Darwin', lat: -12.414, lon: 130.876, category: 'Askeri Üs', severity: 'Bilgi', location: 'Avustralya', description: 'Kuzey Avustralya ortak hava konuşlanma üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-45', title: 'Eskişehir 1. Ana Jet Üssü', lat: 39.784, lon: 30.582, category: 'Askeri Üs', severity: 'Bilgi', location: 'Eskişehir, Türkiye', description: 'Muharip Hava Kuvveti Komutanlığı ana jet üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-46', title: 'Konya 3. Ana Jet Üssü', lat: 37.979, lon: 32.561, category: 'Askeri Üs', severity: 'Bilgi', location: 'Konya, Türkiye', description: 'Anadolu Kartalı tatbikatı ve AWACS konuşlanma üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-47', title: 'Mürted (Akıncı) Hava Üssü', lat: 40.079, lon: 32.565, category: 'Askeri Üs', severity: 'Bilgi', location: 'Ankara, Türkiye', description: 'Hava Kuvvetleri stratejik üssü.', source: 'Global Defense Atlas' },
  { id: 'mb-48', title: 'Mogadişu TURKSOM Üssü', lat: 2.005, lon: 45.285, category: 'Askeri Üs', severity: 'Stratejik', location: 'Somali', description: 'Türkiye Somali Görev Kuvveti eğitim üssü.', source: 'Global Defense Atlas' }
];

const CURATED_NUCLEAR_FACILITIES = [
  { id: 'nuc-1', title: 'Akkuyu Nükleer Güç Santrali', lat: 36.1444, lon: 33.5411, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Mersin, Türkiye', description: '4x1200 MWe VVER-1200 tipi reaktör kompleksi.', source: 'IAEA PRIS' },
  { id: 'nuc-2', title: 'Zaporijya Nükleer Santrali', lat: 47.5122, lon: 34.5856, category: 'Nükleer Tesis', severity: 'Yüksek Risk', location: 'Ukrayna', description: 'Avrupa’nın en büyük nükleer güç santrali (6x VVER-1000).', source: 'IAEA PRIS' },
  { id: 'nuc-3', title: 'Çernobil Nükleer Bölgesi', lat: 51.3892, lon: 30.0994, category: 'Nükleer Tesis', severity: 'İzleme', location: 'Ukrayna', description: 'Yeni Güvenli Koruma Yapısı (NSC) ve izolasyon bölgesi.', source: 'IAEA PRIS' },
  { id: 'nuc-4', title: 'Rivne Nükleer Santrali', lat: 51.3278, lon: 25.8917, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Ukrayna', description: 'Batı Ukrayna aktif 4 reaktörlü güç santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-5', title: 'Khmelnitski Nükleer Santrali', lat: 50.3014, lon: 26.6497, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Ukrayna', description: 'Ukrayna şebekesi aktif nükleer santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-6', title: 'Kozloduy Nükleer Santrali', lat: 43.7461, lon: 23.7706, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Bulgaristan', description: 'Tuna kıyısı 2000 MWe aktif nükleer güç santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-7', title: 'Cernavodă Nükleer Santrali', lat: 44.3222, lon: 28.0572, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Romanya', description: 'CANDU-6 tipi çift üniteli nükleer santral.', source: 'IAEA PRIS' },
  { id: 'nuc-8', title: 'Metsamor (Armenian) NGS', lat: 40.1808, lon: 44.1494, category: 'Nükleer Tesis', severity: 'Yüksek Öncelik', location: 'Ermenistan', description: 'Türkiye sınırına 16 km mesafedeki VVER-440 santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-9', title: 'Barakah Nükleer Santrali', lat: 23.9606, lon: 52.2636, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'BAE', description: 'Arap Yarımadası ilk çok üniteli ticari NGS (4x APR-1400).', source: 'IAEA PRIS' },
  { id: 'nuc-10', title: 'Buşehr Nükleer Santrali', lat: 28.8297, lon: 50.8861, category: 'Nükleer Tesis', severity: 'Yüksek Öncelik', location: 'İran', description: 'Basra Körfezi kıyısı 1000 MWe reaktör.', source: 'IAEA PRIS' },
  { id: 'nuc-11', title: 'Natanz Zenginleştirme Tesisi', lat: 33.7233, lon: 51.7275, category: 'Nükleer Tesis', severity: 'Stratejik', location: 'İsfahan, İran', description: 'Yeraltı uranyum zenginleştirme kompleksi.', source: 'NTI Nuclear Atlas' },
  { id: 'nuc-12', title: 'Fordow Yakıt Zenginleştirme', lat: 34.8844, lon: 50.9964, category: 'Nükleer Tesis', severity: 'Stratejik', location: 'Kum, İran', description: 'Dağ içi korunaklı santrifüj tesisi.', source: 'NTI Nuclear Atlas' },
  { id: 'nuc-13', title: 'Dimona (Negev) Nükleer Merkezi', lat: 31.0014, lon: 35.1447, category: 'Nükleer Tesis', severity: 'Stratejik', location: 'İsrail', description: 'Negev Nükleer Araştırma Merkezi.', source: 'NTI Nuclear Atlas' },
  { id: 'nuc-14', title: 'El-Dabaa Nükleer Santrali', lat: 31.0442, lon: 28.4978, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Mısır', description: 'Akdeniz kıyısı inşa halindeki 4 üniteli NGS.', source: 'IAEA PRIS' },
  { id: 'nuc-15', title: 'Gravelines Nükleer Santrali', lat: 51.0153, lon: 2.1361, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Fransa', description: 'Batı Avrupa en büyük kapasiteli santrali (6x900 MWe).', source: 'IAEA PRIS' },
  { id: 'nuc-16', title: 'Flamanville Nükleer Santrali', lat: 49.5364, lon: -1.8817, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Fransa', description: 'Manş kıyısı EPR yeni nesil reaktör tesisi.', source: 'IAEA PRIS' },
  { id: 'nuc-17', title: 'Hinkley Point C & B', lat: 51.209, lon: -3.127, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Birleşik Krallık', description: 'İngiltere ana nükleer enerji üretim kompleksi.', source: 'IAEA PRIS' },
  { id: 'nuc-18', title: 'Olkiluoto Nükleer Santrali', lat: 61.2369, lon: 21.4408, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Finlandiya', description: 'OL3 EPR ve Onkalo derin jeolojik atık deposu.', source: 'IAEA PRIS' },
  { id: 'nuc-19', title: 'Leningrad Nükleer Santrali', lat: 59.8475, lon: 29.0358, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Rusya', description: 'Finlandiya Körfezi büyük kapasiteli NGS.', source: 'IAEA PRIS' },
  { id: 'nuc-20', title: 'Kola Nükleer Santrali', lat: 67.4664, lon: 32.4733, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Murmansk, Rusya', description: 'Kuzey Kutbu dairesi içindeki ana NGS.', source: 'IAEA PRIS' },
  { id: 'nuc-21', title: 'Kursk Nükleer Santrali', lat: 51.6758, lon: 35.6058, category: 'Nükleer Tesis', severity: 'Yüksek Öncelik', location: 'Rusya', description: 'Ukrayna sınırına yakın stratejik güç santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-22', title: 'Palo Verde Nükleer Santrali', lat: 33.3881, lon: -112.8617, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Arizona, ABD', description: 'ABD’nin en yüksek üretim kapasiteli NGS’si.', source: 'IAEA PRIS' },
  { id: 'nuc-23', title: 'Vogtle Nükleer Santrali', lat: 33.1419, lon: -81.7647, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Georgia, ABD', description: 'AP1000 yeni nesil üniteleri barındıran ABD tesisi.', source: 'IAEA PRIS' },
  { id: 'nuc-24', title: 'Bruce Nuclear Generating Station', lat: 44.325, lon: -81.599, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Ontario, Kanada', description: 'Kuzey Amerika’nın en büyük 8 reaktörlü NGS’si.', source: 'IAEA PRIS' },
  { id: 'nuc-25', title: 'Laguna Verde NGS', lat: 19.7208, lon: -96.4064, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Meksika', description: 'Meksika’nın tek ticari nükleer güç santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-26', title: 'Angra Nükleer Santrali', lat: -23.0078, lon: -44.4583, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Brezilya', description: 'Güney Amerika Atlantik kıyısı nükleer kompleksi.', source: 'IAEA PRIS' },
  { id: 'nuc-27', title: 'Koeberg Nükleer Santrali', lat: -33.6764, lon: 18.4319, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Güney Afrika', description: 'Afrika kıtasının tek aktif ticari NGS’si.', source: 'IAEA PRIS' },
  { id: 'nuc-28', title: 'Kashiwazaki-Kariwa NGS', lat: 37.4283, lon: 138.6017, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Niigata, Japonya', description: '7 üniteli dünyanın en büyük tasarım kapasiteli NGS’si.', source: 'IAEA PRIS' },
  { id: 'nuc-29', title: 'Fukuşima Daiichi (İzleme)', lat: 37.4211, lon: 141.0328, category: 'Nükleer Tesis', severity: 'İzleme', location: 'Japonya', description: 'Devre dışı bırakma ve arıtılmış su tahliye izleme sahası.', source: 'IAEA' },
  { id: 'nuc-30', title: 'Kori Nükleer Kompleksi', lat: 35.3203, lon: 129.2917, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Busan, Güney Kore', description: 'APR-1400 reaktörlerini barındıran yoğun küme.', source: 'IAEA PRIS' },
  { id: 'nuc-31', title: 'Yongbyon Nükleer Kompleksi', lat: 39.7969, lon: 125.7547, category: 'Nükleer Tesis', severity: 'Stratejik', location: 'Kuzey Kore', description: 'Plütonyum ve zenginleştirme araştırma kompleksi.', source: 'NTI Nuclear Atlas' },
  { id: 'nuc-32', title: 'Fuqing Nükleer Santrali', lat: 25.4458, lon: 119.4472, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Fujian, Çin', description: 'Hualong One (HPR1000) pilot ticari santrali.', source: 'IAEA PRIS' },
  { id: 'nuc-33', title: 'Taishan Nükleer Santrali', lat: 21.9183, lon: 112.9817, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Guangdong, Çin', description: 'Çift EPR-1750 üniteli yüksek kapasiteli NGS.', source: 'IAEA PRIS' },
  { id: 'nuc-34', title: 'Kudankulam Nükleer Santrali', lat: 8.1689, lon: 77.7125, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Tamil Nadu, Hindistan', description: 'Hint Okyanusu kıyısı VVER-1000 kümesi.', source: 'IAEA PRIS' },
  { id: 'nuc-35', title: 'Rooppur Nükleer Santrali', lat: 24.0669, lon: 89.0472, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Bangladeş', description: 'Güney Asya yeni nesil 2400 MWe NGS projesi.', source: 'IAEA PRIS' },
  { id: 'nuc-36', title: 'Karachi (KANUPP) NGS', lat: 24.8444, lon: 66.7889, category: 'Nükleer Tesis', severity: 'Kritik Altyapı', location: 'Pakistan', description: 'Hualong One üniteli kıyı nükleer santrali.', source: 'IAEA PRIS' }
];

const CURATED_CONFLICTS = [
  { id: 'conf-1', title: 'Doğu Ukrayna & Donbas Cephe Hattı', lat: 48.25, lon: 37.45, category: 'Çatışma Bölgesi', severity: 'Kritik', location: 'Donetsk/Pokrovsk, Ukrayna', description: 'Yoğun topçu, İHA ve mekanize muharebe temas hattı.', source: 'OSINT / ACLED' },
  { id: 'conf-2', title: 'Zaporijya - Dinyeper Güney Hattı', lat: 47.45, lon: 35.6, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Güney Ukrayna', description: 'Elektronik harp ve cephe hattı hareketliliği.', source: 'OSINT' },
  { id: 'conf-3', title: 'Gazze & Güney Levant Güvenlik Hattı', lat: 31.42, lon: 34.38, category: 'Çatışma Bölgesi', severity: 'Kritik', location: 'Doğu Akdeniz', description: 'Sınır ötesi hava/kara operasyonları ve insani koridor krizi.', source: 'OSINT / UN OCHA' },
  { id: 'conf-4', title: 'Güney Lübnan - Mavi Hat', lat: 33.18, lon: 35.42, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Lübnan Sınırı', description: 'Sınır boyunca roket, hava savunma ve topçu angajmanları.', source: 'OSINT' },
  { id: 'conf-5', title: 'Kızıldeniz & Bab el-Mendep Deniz Güvenliği', lat: 13.45, lon: 42.85, category: 'Çatışma Bölgesi', severity: 'Kritik', location: 'Kızıldeniz', description: 'Ticari gemilere yönelik ASBM/USV/İHA tehditleri ve koalisyon devriyeleri.', source: 'UKMTO / OSINT' },
  { id: 'conf-6', title: 'Hartum & Darfur İç Çatışması', lat: 15.55, lon: 32.55, category: 'Çatışma Bölgesi', severity: 'Kritik', location: 'Sudan', description: 'SAF ve RSF güçleri arasında kentsel ve lojistik hat çatışmaları.', source: 'ACLED' },
  { id: 'conf-7', title: 'Kuzey Kivu (Goma) Çatışma Bölgesi', lat: -1.52, lon: 29.15, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Kongo DC', description: 'M23 ve bölgesel milis gruplarla yoğun çatışma ve göç dalgası.', source: 'UNHCR / ACLED' },
  { id: 'conf-8', title: 'Myanmar (Shan & Rakhine) İç Savaşı', lat: 21.8, lon: 96.8, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Myanmar', description: 'Direniş koalisyonları ile cunta birlikleri arası sınır ticaret hatları mücadelesi.', source: 'OSINT' },
  { id: 'conf-9', title: 'Sahel Üçlü Sınır Bölgesi (Mali-Burkina-Nijer)', lat: 14.5, lon: 0.4, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Sahel', description: 'Devlet dışı silahlı gruplar ve konvoy güvenliği olayları.', source: 'ACLED' },
  { id: 'conf-10', title: 'Somali Aşağı Şabelle Harekat Alanı', lat: 1.95, lon: 44.65, category: 'Çatışma Bölgesi', severity: 'Orta-Yüksek', location: 'Somali', description: 'Karşı-terör operasyonları ve ikmal yolu güvenliği.', source: 'OSINT' },
  { id: 'conf-11', title: 'Suriye Fırat Doğusu Temas Hattı', lat: 36.25, lon: 38.85, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Suriye', description: 'Asimetrik saldırılar, enerji sahası güvenliği ve hava devriyeleri.', source: 'OSINT' },
  { id: 'conf-12', title: 'Haiti (Port-au-Prince) Güvenlik Krizi', lat: 18.54, lon: -72.34, category: 'Çatışma Bölgesi', severity: 'Yüksek', location: 'Haiti', description: 'Silahlı çetelerin liman ve havalimanı çevresindeki kontrol mücadelesi.', source: 'UN' }
];

const CURATED_PROTESTS = [
  { id: 'pr-1', title: 'Paris Emeklilik ve Maliye Protestoları', lat: 48.86, lon: 2.35, category: 'Protesto', severity: 'Orta', location: 'Fransa', description: 'Sendikalar ve kamu çalışanlarının geniş katılımlı yürüyüşleri.', source: 'GDELT' },
  { id: 'pr-2', title: 'Tiflis Anayasa & AB Entegrasyon Mitingleri', lat: 41.69, lon: 44.8, category: 'Protesto', severity: 'Yüksek', location: 'Gürcistan', description: 'Parlamento önünde kesintisiz sivil gösteriler.', source: 'GDELT' },
  { id: 'pr-3', title: 'Belgrad Çevre & Lityum Madeni Karşıtı Eylemler', lat: 44.81, lon: 20.46, category: 'Protesto', severity: 'Orta', location: 'Sırbistan', description: 'Jadar vadisi madencilik planlarına karşı kitlesel gösteriler.', source: 'GDELT' },
  { id: 'pr-4', title: 'Buenos Aires Ekonomik Kemer Sıkma Eylemleri', lat: -34.6, lon: -58.38, category: 'Protesto', severity: 'Orta', location: 'Arjantin', description: 'Üniversite bütçesi ve emekli maaşları odaklı gösteriler.', source: 'GDELT' },
  { id: 'pr-5', title: 'Nairobi Vergi Reformu ve Gençlik Hareketi', lat: -1.29, lon: 36.82, category: 'Protesto', severity: 'Orta', location: 'Kenya', description: 'Ekonomik şeffaflık ve yaşam maliyeti protestoları.', source: 'GDELT' },
  { id: 'pr-6', title: 'Seul Siyasi Kutuplaşma & Sendika Mitingleri', lat: 37.56, lon: 126.97, category: 'Protesto', severity: 'Orta', location: 'Güney Kore', description: 'Merkez meydanlarda haftalık kitlesel mitingler.', source: 'GDELT' },
  { id: 'pr-7', title: 'Atina Ulaşım & Enflasyon Grevi', lat: 37.98, lon: 23.72, category: 'Protesto', severity: 'Düşük-Orta', location: 'Yunanistan', description: 'Deniz ve demiryolu sendikalarının 24 saatlik iş bırakma eylemi.', source: 'GDELT' },
  { id: 'pr-8', title: 'Lima Ulaşım Güvenliği Protestoları', lat: -12.04, lon: -77.04, category: 'Protesto', severity: 'Orta', location: 'Peru', description: 'Ticari taşımacıların güvenlik talepli grevleri.', source: 'GDELT' },
  { id: 'pr-9', title: 'Berlin İklim & Sanayi Politikası Eylemleri', lat: 52.52, lon: 13.4, category: 'Protesto', severity: 'Düşük', location: 'Almanya', description: 'Enerji dönüşümü ve tarım sübvansiyonu gösterileri.', source: 'GDELT' },
  { id: 'pr-10', title: 'Dakka Öğrenci & İstihdam Reformu Gösterileri', lat: 23.81, lon: 90.41, category: 'Protesto', severity: 'Orta', location: 'Bangladeş', description: 'Kamu reformları ve anayasal süreç talepli yürüyüşler.', source: 'GDELT' }
];

const CURATED_CYBER = [
  { id: 'cyb-1', title: 'Avrupa Enerji Şebekesi SCADA Keşif Taraması', lat: 50.11, lon: 8.68, category: 'Siber Tehdit', severity: 'Yüksek', location: 'Frankfurt / Orta Avrupa', description: 'Devlet destekli APT gruplarının OT/ICS uç noktalarına yönelik kimlik avı kampanyası.', source: 'CERT-EU / Threat Intel' },
  { id: 'cyb-2', title: 'ABD Sağlık & Hastane Ağı Fidye Yazılımı (Ransomware)', lat: 38.9, lon: -77.03, category: 'Siber Tehdit', severity: 'Kritik', location: 'Doğu Yakası, ABD', description: 'Çoklu klinik sistemlerini hedef alan veri sızdırma ve şifreleme olayı.', source: 'CISA Alert' },
  { id: 'cyb-3', title: 'Doğu Asya Yarı İletken Tedarik Zinciri APT Sızması', lat: 25.03, lon: 121.56, category: 'Siber Tehdit', severity: 'Kritik', location: 'Taipei, Tayvan', description: 'Çip tasarım fikri mülkiyetini hedefleyen sıfır-gün istismarı.', source: 'Mandiant / OSINT' },
  { id: 'cyb-4', title: 'Baltık Telekom & Denizaltı Kablo Kontrol Ağı DDoS', lat: 59.43, lon: 24.75, category: 'Siber Tehdit', severity: 'Yüksek', location: 'Tallinn, Estonya', description: 'Devlet portalları ve telekom omurgasına yönelik hacimsel saldırı dalgası.', source: 'CCDCOE' },
  { id: 'cyb-5', title: 'Körfez Finans & Petrol Lojistiği Kimlik Avı Operasyonu', lat: 25.2, lon: 55.27, category: 'Siber Tehdit', severity: 'Yüksek', location: 'Dubai, BAE', description: 'Liman lojistiği ve enerji ödemelerini hedefleyen sahte SWIFT/fatura kampanyası.', source: 'Threat Intel' },
  { id: 'cyb-6', title: 'Güney Amerika Bankacılık Truva Atı Dalgası', lat: -23.55, lon: -46.63, category: 'Siber Tehdit', severity: 'Orta', location: 'São Paulo, Brezilya', description: 'Mobil bankacılık API’lerini hedef alan yeni nesil zararlı yazılım kümesi.', source: 'FS-ISAC' },
  { id: 'cyb-7', title: 'Ukrayna Demiryolu & Uydu Modem Hedefli Wiper Riski', lat: 50.45, lon: 30.52, category: 'Siber Tehdit', severity: 'Kritik', location: 'Kiev, Ukrayna', description: 'Lojistik iletişim ağlarını kesintiye uğratmaya yönelik hibrit siber harekat.', source: 'CERT-UA' },
  { id: 'cyb-8', title: 'Japonya Liman Otomasyon Sistemi (Nagoya) Güvenlik Uyarısı', lat: 35.08, lon: 136.88, category: 'Siber Tehdit', severity: 'Yüksek', location: 'Nagoya, Japonya', description: 'Konteyner terminal sistemlerinde zafiyet taraması ve erken müdahale.', source: 'JPCERT' },
  { id: 'cyb-9', title: 'Türkiye & Doğu Akdeniz Kritik Altyapı Botnet Trafiği', lat: 41.01, lon: 28.97, category: 'Siber Tehdit', severity: 'Orta-Yüksek', location: 'İstanbul, Türkiye', description: 'USOM erken uyarı kapsamında IoT cihazları üzerinden yoğunlaşan tarama aktivitesi.', source: 'OSINT / CERT' }
];

const CURATED_HOTSPOTS = [
  { id: 'hs-1', title: 'Tayvan Boğazı Hava-Deniz İhlal Bölgesi (ADIZ)', lat: 24.1, lon: 119.5, category: 'Sıcak Nokta', severity: 'Kritik', location: 'Tayvan Boğazı', description: 'Orta çizgi geçişleri, amfibi tatbikatlar ve deniz ablukası senaryoları.', source: 'INDOPACOM OSINT' },
  { id: 'hs-2', title: 'Güney Çin Denizi (Second Thomas Shoal)', lat: 9.75, lon: 115.86, category: 'Sıcak Nokta', severity: 'Yüksek', location: 'Spratly Adaları', description: 'Sahil güvenlik gemileri arasında ikmal ve egemenlik sürtüşmesi.', source: 'AMTI / CSIS' },
  { id: 'hs-3', title: 'Hürmüz Boğazı Enerji Geçiş Darboğazı', lat: 26.56, lon: 56.25, category: 'Sıcak Nokta', severity: 'Kritik', location: 'Basra Körfezi Çıkışı', description: 'Küresel petrol ve LNG akışının %20’sinin geçtiği yüksek gerilim hattı.', source: 'EIA / UKMTO' },
  { id: 'hs-4', title: 'Suwałki Koridoru (NATO Doğu Kanadı)', lat: 54.1, lon: 23.15, category: 'Sıcak Nokta', severity: 'Yüksek', location: 'Polonya-Litvanya Sınırı', description: 'Kaliningrad ile Belarus arasındaki 65 km’lik stratejik kara köprüsü.', source: 'NATO OSINT' },
  { id: 'hs-5', title: 'Kore Yarımadası DMZ & Kuzey Sınır Hattı (NLL)', lat: 37.95, lon: 126.68, category: 'Sıcak Nokta', severity: 'Yüksek', location: 'Kore Yarımadası', description: 'Balistik füze denemeleri, GPS karıştırma ve topçu hazırlık seviyeleri.', source: 'OSINT' },
  { id: 'hs-6', title: 'Doğu Akdeniz Enerji & Deniz Yetki Alanları', lat: 34.4, lon: 31.8, category: 'Sıcak Nokta', severity: 'Orta-Yüksek', location: 'Doğu Akdeniz', description: 'Hidrokarbon arama sahaları ve denizaltı elektrik/veri kablosu güzergahları.', source: 'OSINT' },
  { id: 'hs-7', title: 'Svalbard & Arktik Kuzey Deniz Rotası', lat: 78.22, lon: 15.65, category: 'Sıcak Nokta', severity: 'Orta-Yüksek', location: 'Arktik Okyanus', description: 'Buzulların çekilmesiyle açılan kuzey rotası ve denizaltı kablo gözetimi.', source: 'Arctic Council OSINT' },
  { id: 'hs-8', title: 'Karadeniz Tahıl Koridoru & Deniz Mayını Riski', lat: 43.8, lon: 30.2, category: 'Sıcak Nokta', severity: 'Yüksek', location: 'Batı Karadeniz', description: 'Ticari tahıl taşımacılığı, USV tehdidi ve serbest sürüklenen mayın taraması.', source: 'MARCOM' },
  { id: 'hs-9', title: 'Essequibo Bölgesi Sınır Gerilimi', lat: 6.4, lon: -59.5, category: 'Sıcak Nokta', severity: 'Orta', location: 'Guyana-Venezuela', description: 'Açık deniz petrol sahaları ve sınır hattında askeri hareketlilik.', source: 'OSINT' },
  { id: 'hs-10', title: 'LAC (Fiili Kontrol Hattı) - Ladakh', lat: 34.15, lon: 78.8, category: 'Sıcak Nokta', severity: 'Orta-Yüksek', location: 'Himalayalar', description: 'Yüksek irtifa sınır altyapısı ve devriye düzenlemeleri.', source: 'OSINT' }
];

const CURATED_GOODNEWS = [
  { id: 'gn-1', title: 'Kuzey Denizi 10 GW Ortak Açık Deniz Rüzgar Adası Bağlantısı Devrede', lat: 55.2, lon: 4.5, category: 'Temiz Enerji', severity: 'Pozitif', location: 'Kuzey Denizi, Avrupa', description: '8 milyon haneye temiz elektrik sağlayacak sınır ötesi deniz üstü rüzgar ağı tam kapasite enerji iletimine başladı.', source: 'European Clean Energy Wire' },
  { id: 'gn-2', title: 'Amazon Havzası Ormansızlaşma Oranında %48’lik Tarihi Düşüş', lat: -3.46, lon: -62.21, category: 'Ekoloji', severity: 'Pozitif', location: 'Amazonas, Brezilya', description: 'Uydu izleme ve yerli topluluk koruması sayesinde yağmur ormanları kaybı son on yılın en düşük seviyesine geriledi.', source: 'INPE / Earth Observatory' },
  { id: 'gn-3', title: 'Orak Hücre Anemisi ve Talasemi İçin CRISPR Gen Tedavisi Yaygınlaşıyor', lat: 42.36, lon: -71.05, category: 'Tıp & Bilim', severity: 'Pozitif', location: 'Boston, ABD / Küresel', description: 'Klinik merkezlerde tek seferlik gen düzenleme tedavisine erişen hastaların %95’inden fazlasında tam iyileşme sağlandı.', source: 'NEJM / WHO' },
  { id: 'gn-4', title: 'Marmara ve Doğu Akdeniz’de Deniz Çayırı (Posidonia) Restorasyon Başarısı', lat: 40.48, lon: 27.6, category: 'Deniz Koruma', severity: 'Pozitif', location: 'Marmara Denizi, Türkiye', description: 'Ekilen deniz çayırı yatakları oksijen üretimini artırırken yerel balık popülasyonunda %35 toparlanma sağladı.', source: 'Akdeniz Deniz Koruma Ağı' },
  { id: 'gn-5', title: 'Küresel Sıtma Aşısı Programı 18 Afrika Ülkesinde Çocuk Ölümlerini %30 Azalttı', lat: 5.6, lon: -0.18, category: 'Halk Sağlığı', severity: 'Pozitif', location: 'Batı & Orta Afrika', description: 'R21/Matrix-M aşısının yaygınlaştırılması milyonlarca çocuğu koruma altına aldı.', source: 'WHO / Gavi' },
  { id: 'gn-6', title: 'Atacama Çölü’nde Dünya’nın En Büyük Güneş + Batarya Depolama Tesisi Açıldı', lat: -23.65, lon: -69.5, category: 'Temiz Enerji', severity: 'Pozitif', location: 'Antofagasta, Şili', description: 'Gece boyunca da şebekeye kesintisiz yenilenebilir baz yük enerjisi sağlayan LFP dev batarya kompleksi aktif.', source: 'IEA Renewables' },
  { id: 'gn-7', title: 'Büyük Set Resifi’nin Kuzey Kesiminde Mercan Örtüsü Rekor Düzeye Çıktı', lat: -16.5, lon: 146.1, category: 'Ekoloji', severity: 'Pozitif', location: 'Queensland, Avustralya', description: 'Isıya dayanıklı mercan yetiştirme ve su kalitesi projeleri resiflerde güçlü geri dönüş başlattı.', source: 'AIMS Marine Science' },
  { id: 'gn-8', title: 'Ozon Tabakası İyileşmesi Planlanandan Hızlı İlerliyor (WMO Raporu)', lat: -75.0, lon: 0.0, category: 'İklim', severity: 'Pozitif', location: 'Antarktika / Küresel', description: 'Montreal Protokolü’nün tam uyumu sayesinde stratosferik ozon tabakası 2040’a kadar tamamen onarılacak.', source: 'WMO / UNEP' },
  { id: 'gn-9', title: 'Sahra Altı Afrika’da Büyük Yeşil Duvar Projesinde 30 Milyon Hektar Canlandırıldı', lat: 14.7, lon: -14.5, category: 'İklim & Tarım', severity: 'Pozitif', location: 'Senegal - Sahel', description: 'Kuraklığa dayanıklı tarımsal ormancılık milyonlarca çiftçi için gıda güvenliği ve gelir yarattı.', source: 'UNCCD' },
  { id: 'gn-10', title: 'Avrupa’da Nehir Bariyerlerinin Kaldırılmasıyla Göçmen Balık Türleri Geri Döndü', lat: 48.13, lon: 16.37, category: 'Biyoçeşitlilik', severity: 'Pozitif', location: 'Tuna & Ren Havzaları', description: 'Eski baraj ve bentlerin kaldırılması 4.800 km nehir ekosistemini yeniden özgürleştirdi.', source: 'Dam Removal Europe' },
  { id: 'gn-11', title: 'Okyanus Temizleme Sistemi Pasifik Çöp Adası’ndan 12.000 Ton Plastik Topladı', lat: 28.0, lon: -142.0, category: 'Deniz Koruma', severity: 'Pozitif', location: 'Kuzey Pasifik', description: 'Toplanan okyanus plastiklerinin %100’ü geri dönüştürülerek dayanıklı sanayi ürünlerine dönüştürüldü.', source: 'The Ocean Cleanup' },
  { id: 'gn-12', title: 'Çin ve Hindistan Güneş Enerjisi Kurulumları Kömür Kapasitesi Artışını İlk Kez Geride Bıraktı', lat: 36.2, lon: 103.8, category: 'Temiz Enerji', severity: 'Pozitif', location: 'Asya', description: 'Maliyetlerin düşmesiyle güneş ve rüzgar santralleri yeni elektrik talebinin ana kaynağı haline geldi.', source: 'Ember Climate' }
];