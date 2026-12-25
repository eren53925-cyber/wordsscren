/* =====================================================================
   WORLD MONITOR — Küresel Katman Veri Setleri (layers-data.js)
   Zenginleştirilmiş gerçek coğrafi veri setleri:
   - Denizaltı fiber optik kabloları (polyline)
   - Küresel petrol & doğalgaz boru hatları (polyline)
   - Deniz ticaret koridorları (dashed polyline & gemi simülasyon rotaları)
   - UNHCR yerinden edilme akış koridorları (oklu yaylar)
   - Uydu yörünge parametreleri (canlı simülasyon)
   - Tüm stratejik tesis/nokta/bölge katmanları ve canlı API yedekleri
===================================================================== */
window.WM_DATA = (() => {
  "use strict";

  const NOW_ISO = () => new Date().toISOString();

  /* -----------------------------------------------------------------
     DENİZALTI FİBER OPTİK KABLOLARI (20 büyük kıtalararası hat)
  ----------------------------------------------------------------- */
  const SUBMARINE_CABLES = [
    {
      id: "cab-marea",
      name: "MAREA",
      color: "#06b6d4",
      capacity: "200 Tbps",
      lengthKm: 6600,
      rfs: 2018,
      owners: "Meta, Microsoft, Telxius",
      endpoints: "Virginia Beach (ABD) ↔ Bilbao (İspanya)",
      coords: [[36.85, -75.98], [38.2, -65.0], [40.5, -45.0], [42.1, -24.0], [43.3, -8.5], [43.35, -3.02]]
    },
    {
      id: "cab-grace-hopper",
      name: "Grace Hopper",
      color: "#22d3ee",
      capacity: "352 Tbps",
      lengthKm: 7300,
      rfs: 2022,
      owners: "Google",
      endpoints: "New York (ABD) ↔ Bude (İngiltere) / Bilbao (İspanya)",
      coords: [[40.76, -72.85], [42.0, -58.0], [45.0, -38.0], [48.2, -18.0], [50.82, -4.54]]
    },
    {
      id: "cab-dunant",
      name: "Dunant",
      color: "#38bdf8",
      capacity: "250 Tbps",
      lengthKm: 6400,
      rfs: 2021,
      owners: "Google, Orange",
      endpoints: "Virginia Beach (ABD) ↔ Saint-Hilaire (Fransa)",
      coords: [[36.85, -75.98], [39.5, -58.0], [43.0, -36.0], [46.0, -16.0], [46.72, -1.94]]
    },
    {
      id: "cab-havfrue",
      name: "Havfrue / AEC-2",
      color: "#0ea5e9",
      capacity: "108 Tbps",
      lengthKm: 7200,
      rfs: 2020,
      owners: "Google, Meta, Aqua Comms",
      endpoints: "New Jersey (ABD) ↔ Danimarka / İrlanda",
      coords: [[40.15, -74.02], [47.5, -50.0], [54.5, -26.0], [56.0, -6.0], [55.73, 8.18]]
    },
    {
      id: "cab-apollo",
      name: "Apollo",
      color: "#67e8f9",
      capacity: "3.2 Tbps (yükseltilmiş)",
      lengthKm: 13000,
      rfs: 2003,
      owners: "Vodafone",
      endpoints: "New York ↔ Cornwall (İngiltere) / Lannion (Fransa)",
      coords: [[40.6, -73.7], [43.5, -52.0], [46.8, -30.0], [49.1, -12.0], [50.1, -5.5]]
    },
    {
      id: "cab-ellalink",
      name: "EllaLink",
      color: "#2dd4bf",
      capacity: "100 Tbps",
      lengthKm: 6200,
      rfs: 2021,
      owners: "EllaLink Group",
      endpoints: "Fortaleza (Brezilya) ↔ Sines (Portekiz)",
      coords: [[-3.72, -38.52], [4.5, -32.0], [16.0, -25.0], [28.0, -17.0], [37.95, -8.87]]
    },
    {
      id: "cab-equiano",
      name: "Equiano",
      color: "#14b8a6",
      capacity: "144 Tbps",
      lengthKm: 15000,
      rfs: 2022,
      owners: "Google",
      endpoints: "Lizbon (Portekiz) ↔ Cape Town (Güney Afrika)",
      coords: [[38.7, -9.4], [28.0, -16.5], [14.7, -18.0], [4.0, -2.5], [6.42, 3.4], [-8.8, 12.2], [-22.9, 13.8], [-33.9, 18.4]]
    },
    {
      id: "cab-2africa-west",
      name: "2Africa (Batı Kolu)",
      color: "#a78bfa",
      capacity: "180 Tbps",
      lengthKm: 45000,
      rfs: 2024,
      owners: "Meta, China Mobile, MTN, Orange, Vodafone",
      endpoints: "İngiltere ↔ Portekiz ↔ Batı Afrika ↔ Cape Town",
      coords: [[50.8, -4.6], [42.0, -10.5], [33.5, -9.0], [14.7, -18.6], [5.5, -0.2], [4.0, 7.0], [-4.3, 11.2], [-18.0, 11.2], [-34.0, 18.5]]
    },
    {
      id: "cab-2africa-east",
      name: "2Africa (Doğu Kolu)",
      color: "#c084fc",
      capacity: "180 Tbps",
      lengthKm: 45000,
      rfs: 2024,
      owners: "Meta, Vodafone, Telecom Egypt, STC",
      endpoints: "Marsilya ↔ İskenderiye ↔ Kızıldeniz ↔ Mombasa ↔ Cape Town",
      coords: [[43.29, 5.37], [38.2, 12.5], [34.5, 22.0], [31.2, 29.9], [27.5, 34.2], [21.5, 38.8], [12.5, 43.5], [11.6, 51.5], [-4.05, 39.67], [-19.8, 36.2], [-25.9, 33.5], [-34.0, 18.5]]
    },
    {
      id: "cab-seamewe5",
      name: "SEA-ME-WE 5",
      color: "#f59e0b",
      capacity: "24 Tbps",
      lengthKm: 20000,
      rfs: 2016,
      owners: "Türk Telekom, Orange, Singtel, Telecom Italia",
      endpoints: "Marsilya (Fransa) ↔ Marmaris/İskenderun ↔ Süveyş ↔ Singapur",
      coords: [[43.29, 5.37], [37.5, 15.2], [36.8, 28.2], [31.2, 29.9], [29.9, 32.55], [21.5, 38.9], [12.6, 43.5], [13.5, 58.0], [18.9, 72.5], [6.9, 79.8], [5.8, 95.0], [1.29, 103.85]]
    },
    {
      id: "cab-seamewe6",
      name: "SEA-ME-WE 6",
      color: "#fbbf24",
      capacity: "126 Tbps",
      lengthKm: 19200,
      rfs: 2025,
      owners: "SubCom, Singtel, Bharti Airtel, Orange, Microsoft",
      endpoints: "Marsilya ↔ Mısır ↔ Mumbai ↔ Singapur",
      coords: [[43.29, 5.37], [35.9, 14.5], [32.0, 27.0], [31.25, 32.3], [22.0, 38.4], [12.7, 43.4], [18.5, 65.0], [19.07, 72.87], [6.8, 79.9], [4.5, 96.5], [1.29, 103.85]]
    },
    {
      id: "cab-peace",
      name: "PEACE",
      color: "#f472b6",
      capacity: "192 Tbps",
      lengthKm: 22000,
      rfs: 2022,
      owners: "Hengtong Group, PCCW",
      endpoints: "Marsilya ↔ Kızıldeniz ↔ Karaçi / Mombasa ↔ Singapur",
      coords: [[43.29, 5.37], [35.0, 18.0], [31.2, 30.0], [20.5, 39.0], [12.5, 43.5], [15.0, 56.0], [24.85, 67.0], [6.5, 76.0], [1.29, 103.85]]
    },
    {
      id: "cab-turcyos",
      name: "Turcyos-2 & MedNautilus",
      color: "#ef4444",
      capacity: "40 Tbps",
      lengthKm: 7000,
      rfs: 2011,
      owners: "Türk Telekom / Sparkle",
      endpoints: "İstanbul ↔ Atina ↔ Katanya ↔ Hayfa / KKTC",
      coords: [[41.0, 28.9], [39.6, 26.0], [37.9, 23.7], [37.5, 15.1], [35.2, 24.5], [35.3, 33.9], [32.8, 34.95]]
    },
    {
      id: "cab-faster",
      name: "FASTER",
      color: "#34d399",
      capacity: "60 Tbps",
      lengthKm: 9000,
      rfs: 2016,
      owners: "Google, China Mobile, KDDI, Singtel",
      endpoints: "Oregon (ABD) ↔ Chiba/Shima (Japonya)",
      coords: [[43.36, -124.22], [44.5, -145.0], [42.0, -170.0], [40.0, 165.0], [36.5, 148.0], [35.0, 140.3]]
    },
    {
      id: "cab-unity",
      name: "Unity / EAC-Pacific",
      color: "#10b981",
      capacity: "7.68 Tbps (yükseltilmiş)",
      lengthKm: 9620,
      rfs: 2010,
      owners: "Google, KDDI, Bharti Airtel, Singtel",
      endpoints: "Los Angeles (ABD) ↔ Chikura (Japonya)",
      coords: [[33.84, -118.4], [34.5, -142.0], [35.0, -168.0], [35.2, 168.0], [35.0, 149.0], [34.95, 139.95]]
    },
    {
      id: "cab-aag",
      name: "Asia-America Gateway (AAG)",
      color: "#fb7185",
      capacity: "2.88 Tbps (yükseltilmiş)",
      lengthKm: 20000,
      rfs: 2009,
      owners: "AT&T, Telstra, Viettel, PLDT",
      endpoints: "California ↔ Hawaii ↔ Guam ↔ Hong Kong / Singapur",
      coords: [[35.3, -120.8], [26.0, -140.0], [21.3, -157.8], [16.5, -178.0], [13.5, 144.8], [14.6, 120.9], [22.28, 114.15], [12.0, 110.5], [1.29, 103.85]]
    },
    {
      id: "cab-sjc",
      name: "Southeast Asia–Japan (SJC)",
      color: "#60a5fa",
      capacity: "28 Tbps",
      lengthKm: 8900,
      rfs: 2013,
      owners: "Google, China Mobile, KDDI, Singtel",
      endpoints: "Singapur ↔ Hong Kong ↔ Filipinler ↔ Japonya",
      coords: [[1.29, 103.85], [5.5, 112.0], [14.2, 119.2], [22.25, 114.2], [26.5, 124.5], [34.95, 139.95]]
    },
    {
      id: "cab-southern-cross",
      name: "Southern Cross NEXT",
      color: "#38bdf8",
      capacity: "72 Tbps",
      lengthKm: 15840,
      rfs: 2022,
      owners: "Southern Cross, Telstra, Spark NZ",
      endpoints: "Sydney (Avustralya) ↔ Auckland ↔ Fiji ↔ Los Angeles (ABD)",
      coords: [[-33.86, 151.21], [-36.85, 174.76], [-18.14, 178.42], [2.0, -170.0], [19.5, -145.0], [33.9, -118.4]]
    },
    {
      id: "cab-monet",
      name: "Monet",
      color: "#4ade80",
      capacity: "64 Tbps",
      lengthKm: 10556,
      rfs: 2017,
      owners: "Google, Algar, Antel, Angola Cables",
      endpoints: "Boca Raton (ABD) ↔ Fortaleza / Santos (Brezilya)",
      coords: [[26.36, -80.08], [18.5, -62.0], [6.5, -45.0], [-3.72, -38.52], [-12.97, -38.5], [-23.96, -46.33]]
    },
    {
      id: "cab-farice",
      name: "DANICE / FARICE",
      color: "#94a3b8",
      capacity: "40 Tbps",
      lengthKm: 2250,
      rfs: 2009,
      owners: "Farice ehf",
      endpoints: "İskoçya / Danimarka ↔ Faroe ↔ İzlanda",
      coords: [[55.7, 8.2], [58.5, -1.5], [62.0, -6.8], [63.8, -16.5], [64.15, -21.95]]
    }
  ];

  /* -----------------------------------------------------------------
     KÜRESEL PETROL & DOĞALGAZ BORU HATLARI (18 ana hat)
  ----------------------------------------------------------------- */
  const PIPELINES = [
    {
      id: "pip-btc",
      name: "Bakü–Tiflis–Ceyhan (BTC)",
      kind: "Petrol",
      color: "#f97316",
      lengthKm: 1768,
      capacity: "1.2 milyon varil/gün",
      status: "Aktif",
      coords: [[40.37, 49.87], [41.71, 44.82], [40.1, 41.3], [39.75, 37.0], [36.9, 35.95]]
    },
    {
      id: "pip-tanap",
      name: "TANAP (Trans-Anadolu Doğalgaz)",
      kind: "Doğalgaz",
      color: "#38bdf8",
      lengthKm: 1850,
      capacity: "16 milyar m³/yıl",
      status: "Aktif",
      coords: [[41.45, 42.98], [39.9, 41.27], [39.75, 37.01], [39.92, 32.85], [39.77, 30.52], [40.9, 26.35]]
    },
    {
      id: "pip-tap",
      name: "TAP (Trans-Adriyatik)",
      kind: "Doğalgaz",
      color: "#06b6d4",
      lengthKm: 878,
      capacity: "10 milyar m³/yıl",
      status: "Aktif",
      coords: [[40.9, 26.35], [40.63, 22.94], [40.6, 20.5], [40.72, 19.45], [40.35, 18.17]]
    },
    {
      id: "pip-turkstream",
      name: "TürkAkım (TurkStream)",
      kind: "Doğalgaz",
      color: "#0ea5e9",
      lengthKm: 930,
      capacity: "31.5 milyar m³/yıl",
      status: "Aktif",
      coords: [[44.89, 37.32], [43.3, 33.0], [41.63, 28.1], [41.25, 26.85], [43.2, 23.3], [44.8, 20.45]]
    },
    {
      id: "pip-bluestream",
      name: "Mavi Akım (Blue Stream)",
      kind: "Doğalgaz",
      color: "#22d3ee",
      lengthKm: 1213,
      capacity: "16 milyar m³/yıl",
      status: "Aktif",
      coords: [[44.32, 38.68], [42.6, 37.4], [41.28, 36.33], [39.92, 32.85]]
    },
    {
      id: "pip-kirkuk-ceyhan",
      name: "Kerkük–Ceyhan Petrol Boru Hattı",
      kind: "Petrol",
      color: "#fb923c",
      lengthKm: 970,
      capacity: "1.6 milyon varil/gün",
      status: "Kısmi / İzlemede",
      coords: [[35.47, 44.39], [36.85, 42.95], [37.16, 40.6], [37.05, 37.38], [36.88, 35.95]]
    },
    {
      id: "pip-druzhba",
      name: "Druzhba (Dostluk) Petrol Hattı",
      kind: "Petrol",
      color: "#ea580c",
      lengthKm: 4000,
      capacity: "1.2–1.4 milyon varil/gün",
      status: "Kısmi / Yaptırım",
      coords: [[54.9, 52.3], [52.9, 36.1], [52.04, 29.25], [52.1, 23.7], [52.5, 19.6], [53.1, 14.3]]
    },
    {
      id: "pip-yamal",
      name: "Yamal–Avrupa Doğalgaz Hattı",
      kind: "Doğalgaz",
      color: "#60a5fa",
      lengthKm: 4196,
      capacity: "33 milyar m³/yıl",
      status: "Düşük Akış / Kesik",
      coords: [[60.9, 63.0], [58.0, 50.0], [55.7, 37.6], [53.9, 27.5], [52.2, 21.0], [52.35, 14.5]]
    },
    {
      id: "pip-power-siberia",
      name: "Sibirya'nın Gücü (Power of Siberia)",
      kind: "Doğalgaz",
      color: "#38bdf8",
      lengthKm: 3000,
      capacity: "38 milyar m³/yıl",
      status: "Aktif",
      coords: [[59.9, 113.0], [58.5, 121.5], [55.5, 124.7], [50.28, 127.53], [45.8, 126.5]]
    },
    {
      id: "pip-espo",
      name: "ESPO (Doğu Sibirya–Pasifik Petrol)",
      kind: "Petrol",
      color: "#f59e0b",
      lengthKm: 4857,
      capacity: "1.6 milyon varil/gün",
      status: "Aktif",
      coords: [[56.0, 98.0], [56.8, 108.0], [55.0, 124.0], [48.5, 135.0], [42.8, 132.9]]
    },
    {
      id: "pip-west-east",
      name: "Çin Batı–Doğu Doğalgaz Hattı",
      kind: "Doğalgaz",
      color: "#2dd4bf",
      lengthKm: 8700,
      capacity: "30 milyar m³/yıl",
      status: "Aktif",
      coords: [[44.2, 80.5], [40.1, 94.6], [36.06, 103.83], [34.26, 108.94], [32.0, 116.5], [31.23, 121.47]]
    },
    {
      id: "pip-petroline",
      name: "Petroline (Doğu–Batı Suudi Arabistan)",
      kind: "Petrol",
      color: "#f97316",
      lengthKm: 1200,
      capacity: "5 milyon varil/gün",
      status: "Aktif (Hürmüz alternatifi)",
      coords: [[25.94, 49.67], [24.6, 46.7], [24.1, 42.5], [24.09, 38.06]]
    },
    {
      id: "pip-keystone",
      name: "Keystone Petrol Hattı",
      kind: "Petrol",
      color: "#fb923c",
      lengthKm: 3462,
      capacity: "590 bin varil/gün",
      status: "Aktif",
      coords: [[52.64, -111.3], [49.9, -104.6], [45.5, -97.9], [40.1, -96.5], [35.98, -96.77], [29.88, -93.94]]
    },
    {
      id: "pip-taps",
      name: "Trans-Alaska Petrol Hattı (TAPS)",
      kind: "Petrol",
      color: "#f59e0b",
      lengthKm: 1287,
      capacity: "2.1 milyon varil/gün (tasarım)",
      status: "Aktif",
      coords: [[70.25, -148.34], [66.8, -150.6], [64.84, -147.72], [61.13, -146.35]]
    },
    {
      id: "pip-colonial",
      name: "Colonial Yakıt Hattı (ABD)",
      kind: "Petrol",
      color: "#fdba74",
      lengthKm: 8850,
      capacity: "2.5 milyon varil/gün",
      status: "Aktif",
      coords: [[29.76, -95.37], [30.5, -90.2], [33.75, -84.39], [35.22, -80.84], [37.54, -77.43], [40.62, -74.2]]
    },
    {
      id: "pip-transmed",
      name: "TransMed (Cezayir–İtalya)",
      kind: "Doğalgaz",
      color: "#34d399",
      lengthKm: 2475,
      capacity: "33.5 milyar m³/yıl",
      status: "Aktif",
      coords: [[32.92, 3.28], [36.0, 7.5], [37.0, 10.9], [37.65, 12.6], [40.85, 14.27], [44.5, 11.34]]
    },
    {
      id: "pip-nordstream",
      name: "Nord Stream 1 / 2",
      kind: "Doğalgaz",
      color: "#94a3b8",
      lengthKm: 1224,
      capacity: "110 milyar m³/yıl (toplam)",
      status: "Devre Dışı / Hasarlı",
      coords: [[60.7, 28.7], [59.8, 22.0], [57.3, 18.8], [55.2, 15.1], [54.15, 13.65]]
    },
    {
      id: "pip-baltic",
      name: "Baltic Pipe",
      kind: "Doğalgaz",
      color: "#38bdf8",
      lengthKm: 900,
      capacity: "10 milyar m³/yıl",
      status: "Aktif",
      coords: [[58.8, 3.2], [56.2, 8.1], [55.2, 11.5], [54.09, 15.05]]
    }
  ];

  /* -----------------------------------------------------------------
     DENİZ TİCARET ROTALARI (12 ana koridor + gemi simülasyonu)
  ----------------------------------------------------------------- */
  const TRADE_ROUTES = [
    {
      id: "tr-asia-eu-suez",
      name: "Asya–Avrupa Koridoru (Süveyş)",
      volume: "Küresel ticaretin ~%12'si",
      color: "#38bdf8",
      ships: 24,
      coords: [[31.2, 121.8], [22.2, 114.2], [12.0, 110.5], [1.25, 103.85], [5.8, 95.0], [6.2, 79.8], [12.2, 54.0], [12.6, 43.4], [21.5, 38.5], [29.95, 32.55], [31.3, 32.3], [35.5, 18.5], [36.0, -5.5], [43.5, -10.5], [50.0, -3.5], [51.9, 4.1]]
    },
    {
      id: "tr-asia-eu-cape",
      name: "Asya–Avrupa Koridoru (Ümit Burnu)",
      volume: "Süveyş krizi alternatif rotası",
      color: "#0ea5e9",
      ships: 14,
      coords: [[31.2, 121.8], [1.25, 103.85], [-6.0, 104.0], [-18.0, 74.0], [-30.0, 38.0], [-34.8, 20.0], [-33.0, 16.5], [-5.0, -8.0], [16.0, -19.5], [36.0, -10.5], [50.0, -3.5], [51.9, 4.1]]
    },
    {
      id: "tr-transpacific",
      name: "Trans-Pasifik Ana Hattı",
      volume: "26+ milyon TEU/yıl",
      color: "#22d3ee",
      ships: 20,
      coords: [[31.2, 121.8], [35.5, 140.2], [41.5, 165.0], [42.5, -172.0], [39.5, -148.0], [33.7, -118.2]]
    },
    {
      id: "tr-transatlantic",
      name: "Trans-Atlantik Ana Hattı",
      volume: "Avrupa–Kuzey Amerika konteyner",
      color: "#67e8f9",
      ships: 16,
      coords: [[51.9, 4.1], [50.2, -3.5], [47.5, -24.0], [43.5, -48.0], [40.5, -73.8]]
    },
    {
      id: "tr-gulf-asia",
      name: "Basra Körfezi–Doğu Asya Enerji Rotası",
      volume: "~15 milyon varil petrol/gün",
      color: "#f59e0b",
      ships: 16,
      coords: [[26.8, 50.5], [26.5, 56.3], [22.5, 62.5], [13.5, 72.0], [5.8, 80.5], [5.5, 95.5], [1.25, 103.85], [12.0, 110.5], [24.0, 119.5], [35.5, 140.2]]
    },
    {
      id: "tr-blacksea-med",
      name: "Karadeniz–Akdeniz Tahıl & Enerji Koridoru",
      volume: "Türk Boğazları geçişli kritik hat",
      color: "#facc15",
      ships: 12,
      coords: [[46.4, 30.8], [43.5, 30.2], [41.22, 29.11], [40.98, 28.97], [40.5, 27.3], [40.05, 26.2], [38.0, 25.0], [35.8, 19.0], [36.0, -5.5]]
    },
    {
      id: "tr-us-eu-energy",
      name: "ABD Körfez–Avrupa LNG & Petrol",
      volume: "Avrupa enerji güvenliği hattı",
      color: "#fb923c",
      ships: 10,
      coords: [[29.2, -94.8], [24.5, -82.0], [30.0, -70.0], [40.0, -45.0], [48.5, -18.0], [51.9, 4.1]]
    },
    {
      id: "tr-panama-asia",
      name: "ABD Doğu–Panama–Asya Hattı",
      volume: "Yıllık 14.000+ gemi geçişi",
      color: "#34d399",
      ships: 12,
      coords: [[40.5, -73.8], [26.0, -76.5], [16.0, -77.0], [9.35, -79.9], [8.9, -79.55], [11.0, -96.0], [19.0, -130.0], [28.0, -165.0], [33.5, 165.0], [35.5, 140.2]]
    },
    {
      id: "tr-samerica-asia",
      name: "Güney Amerika–Asya Hammadde Rotası",
      volume: "Demir cevheri, soya ve bakır",
      color: "#10b981",
      ships: 10,
      coords: [[-24.0, -46.2], [-34.5, -52.5], [-40.0, -25.0], [-36.0, 10.0], [-34.8, 20.0], [-20.0, 58.0], [-4.0, 96.0], [1.25, 103.85], [31.2, 121.8]]
    },
    {
      id: "tr-aus-asia",
      name: "Avustralya–Doğu Asya Kuru Yük & LNG",
      volume: "Dünyanın en yoğun dökme yük hattı",
      color: "#2dd4bf",
      ships: 8,
      coords: [[-20.3, 118.6], [-10.0, 118.0], [2.0, 121.0], [18.0, 122.0], [31.2, 121.8]]
    },
    {
      id: "tr-wafrica-eu",
      name: "Batı Afrika–Avrupa Enerji Hattı",
      volume: "Nijerya & Angola petrol ihracatı",
      color: "#c084fc",
      ships: 8,
      coords: [[-8.8, 13.0], [3.5, 5.5], [4.0, -4.0], [14.5, -18.5], [31.0, -12.0], [43.5, -10.5], [50.0, -3.5]]
    },
    {
      id: "tr-nsr",
      name: "Kuzey Deniz Yolu (Arktik)",
      volume: "Mevsimsel buz kırıcılı rota",
      color: "#94a3b8",
      ships: 4,
      coords: [[69.0, 33.1], [72.5, 55.0], [74.5, 80.0], [78.0, 105.0], [74.5, 140.0], [70.0, 175.0], [65.5, -169.0]]
    }
  ];

  /* -----------------------------------------------------------------
     UNHCR YERİNDEN EDİLME AKIŞLARI (14 ana göç/mülteci koridoru)
  ----------------------------------------------------------------- */
  const DISPLACEMENT_FLOWS = [
    { id: "dp-syr-tr", name: "Suriye → Türkiye", count: "~3.1 Milyon", status: "Geçici Koruma", from: [36.2, 37.15], to: [39.9, 32.85], note: "Dünyanın en büyük mülteci barındırma koridorlarından biri." },
    { id: "dp-syr-de", name: "Suriye → Avrupa / Almanya", count: "~950 Bin", status: "İltica / Oturum", from: [35.5, 36.8], to: [51.1, 10.4], note: "Doğu Akdeniz ve Balkan rotası üzerinden." },
    { id: "dp-syr-lb", name: "Suriye → Lübnan", count: "~780 Bin", status: "Kayıtlı / Yüksek Baskı", from: [34.7, 36.7], to: [33.89, 35.5], note: "Kişi başına en yüksek mülteci yoğunluğu." },
    { id: "dp-ukr-pl", name: "Ukrayna → Polonya", count: "~980 Bin", status: "Geçici Koruma", from: [49.84, 24.03], to: [52.23, 21.01], note: "2022 sonrası ana çıkış koridoru." },
    { id: "dp-ukr-de", name: "Ukrayna → Almanya", count: "~1.2 Milyon", status: "Geçici Koruma", from: [50.45, 30.52], to: [52.52, 13.4], note: "AB içi en büyük Ukraynalı nüfus." },
    { id: "dp-sdn-td", name: "Sudan → Çad", count: "~700 Bin", status: "Acil İnsani Kriz", from: [13.63, 25.35], to: [13.8, 20.8], note: "Darfur çatışmalarından kaçış." },
    { id: "dp-sdn-eg", name: "Sudan → Mısır", count: "~1.2 Milyon", status: "Acil Sığınma", from: [15.5, 32.56], to: [26.8, 31.2], note: "Kuzey Sudan kaynaklı yoğun akış." },
    { id: "dp-ven-co", name: "Venezuela → Kolombiya", count: "~2.8 Milyon", status: "Geçici Koruma Statüsü", from: [10.48, -66.9], to: [4.71, -74.07], note: "Latin Amerika'daki en büyük yerinden edilme." },
    { id: "dp-ven-pe", name: "Venezuela → Peru", count: "~1.5 Milyon", status: "Göçmen / Mülteci", from: [8.0, -67.0], to: [-12.05, -77.04], note: "And koridoru üzerinden güneye akış." },
    { id: "dp-afg-pk", name: "Afganistan → Pakistan", count: "~1.6 Milyon", status: "Yüksek Gerilim", from: [34.55, 69.2], to: [33.68, 73.04], note: "Uzun süreli göç ve geri gönderme baskısı." },
    { id: "dp-afg-ir", name: "Afganistan → İran", count: "~3.4 Milyon", status: "Kayıtlı / Kayıtsız", from: [34.34, 62.2], to: [35.69, 51.39], note: "Dünyanın en büyük mülteci nüfuslarından biri." },
    { id: "dp-mmr-bd", name: "Myanmar (Arakan) → Bangladeş", count: "~980 Bin", status: "Cox's Bazar Kampları", from: [20.5, 92.5], to: [21.43, 91.97], note: "Rohingya mülteci yerleşimleri." },
    { id: "dp-drc-ug", name: "DRC → Uganda", count: "~530 Bin", status: "Yerleşim Alanları", from: [-1.66, 29.22], to: [0.35, 32.58], note: "Doğu Kongo şiddet dalgası kaynaklı." },
    { id: "dp-som-ke", name: "Somali → Kenya (Dadaab)", count: "~420 Bin", status: "Kamp Yerleşimi", from: [2.05, 45.32], to: [0.05, 40.31], note: "Kuraklık ve güvenlik tehdidi kaynaklı." }
  ];

  /* -----------------------------------------------------------------
     UYDULAR — YÖRÜNGE GÖZETİMİ (14 uydu)
  ----------------------------------------------------------------- */
  const SATELLITES = [
    { id: "sat-iss", name: "ISS (Uluslararası Uzay İstasyonu)", norad: "25544", type: "İnsanlı İstasyon", inc: 51.64, altKm: 418, periodMin: 92.9, phaseDeg: 20, lon0: 15, color: "#38bdf8", liveApi: true },
    { id: "sat-tiangong", name: "Tiangong (Çin Uzay İstasyonu)", norad: "48274", type: "İnsanlı İstasyon", inc: 41.47, altKm: 390, periodMin: 92.2, phaseDeg: 110, lon0: 105, color: "#f59e0b" },
    { id: "sat-imece", name: "İMECE (Türkiye Yer Gözlem)", norad: "56178", type: "Yüksek Çözünürlüklü EO", inc: 97.9, altKm: 680, periodMin: 98.3, phaseDeg: 45, lon0: 32, color: "#f43f5e" },
    { id: "sat-gokturk2", name: "Göktürk-2 (Türkiye EO)", norad: "39030", type: "Keşif / Gözlem", inc: 98.1, altKm: 685, periodMin: 98.4, phaseDeg: 210, lon0: 28, color: "#fb7185" },
    { id: "sat-sentinel2a", name: "Sentinel-2A (ESA Copernicus)", norad: "40697", type: "Optik Gözlem", inc: 98.56, altKm: 786, periodMin: 100.6, phaseDeg: 85, lon0: -10, color: "#10b981" },
    { id: "sat-sentinel1a", name: "Sentinel-1A (ESA SAR Radar)", norad: "39634", type: "SAR Radar", inc: 98.18, altKm: 693, periodMin: 98.6, phaseDeg: 165, lon0: -60, color: "#34d399" },
    { id: "sat-landsat9", name: "Landsat 9 (NASA/USGS)", norad: "49260", type: "Optik / Termal EO", inc: 98.2, altKm: 705, periodMin: 98.9, phaseDeg: 260, lon0: -95, color: "#2dd4bf" },
    { id: "sat-worldview3", name: "WorldView-3 (Maxar)", norad: "40115", type: "Ticari Görüntüleme (31cm)", inc: 97.9, altKm: 617, periodMin: 97.0, phaseDeg: 320, lon0: 48, color: "#a78bfa" },
    { id: "sat-hubble", name: "Hubble Uzay Teleskobu", norad: "20580", type: "Astrofizik", inc: 28.47, altKm: 535, periodMin: 95.4, phaseDeg: 140, lon0: -35, color: "#c084fc" },
    { id: "sat-noaa21", name: "NOAA-21 (JPSS-2)", norad: "54234", type: "Meteoroloji", inc: 98.7, altKm: 824, periodMin: 101.4, phaseDeg: 30, lon0: 140, color: "#60a5fa" },
    { id: "sat-terra", name: "Terra (NASA EOS)", norad: "25994", type: "İklim & Yangın İzleme", inc: 98.2, altKm: 705, periodMin: 98.9, phaseDeg: 195, lon0: 75, color: "#facc15" },
    { id: "sat-aqua", name: "Aqua (NASA EOS)", norad: "27424", type: "Okyanus & Atmosfer", inc: 98.2, altKm: 705, periodMin: 98.9, phaseDeg: 295, lon0: -130, color: "#22d3ee" },
    { id: "sat-gps3", name: "GPS III SV06 (NAVSTAR)", norad: "55268", type: "GNSS Navigasyon (MEO)", inc: 55.0, altKm: 20200, periodMin: 718, phaseDeg: 75, lon0: 0, color: "#eab308" },
    { id: "sat-starlink", name: "Starlink-31000 Kümesi", norad: "58001", type: "Haberleşme (LEO)", inc: 53.2, altKm: 550, periodMin: 95.6, phaseDeg: 250, lon0: -75, color: "#e2e8f0" }
  ];

  /* -----------------------------------------------------------------
     GAMA IŞINLAMA TESİSLERİ (30 küresel endüstriyel tesis)
  ----------------------------------------------------------------- */
  const GAMMA_IRRADIATION = [
    ["GAMMA-PAK Sterilizasyon", "Çerkezköy, Türkiye", 41.28, 27.99, "Co-60 & E-Beam", "Tıbbi cihaz & gıda"],
    ["Steris AST — Chester", "New York, ABD", 41.36, -74.27, "Co-60 Gama", "Tıbbi sterilizasyon"],
    ["Steris AST — Morton Grove", "Illinois, ABD", 42.04, -87.78, "Co-60 Gama", "Tıbbi ekipman"],
    ["Steris AST — Libertyville", "Illinois, ABD", 42.28, -87.95, "Co-60 Gama", "Sağlık ürünleri"],
    ["Steris AST — Ontario", "California, ABD", 34.06, -117.65, "Co-60 Gama", "Tıbbi & laboratuvar"],
    ["Steris AST — El Paso", "Teksas, ABD", 31.76, -106.48, "Co-60 Gama", "Sağlık & sınır lojistiği"],
    ["Sotera / Sterigenics — Atlanta", "Georgia, ABD", 33.88, -84.51, "Co-60 Gama", "Farmasötik sterilizasyon"],
    ["Sotera / Nordion — Ottawa", "Ontario, Kanada", 45.34, -75.88, "Co-60 Üretim", "Dünya Co-60 ana kaynağı"],
    ["Steris AST — Tullamore", "İrlanda", 53.27, -7.49, "Co-60 & E-Beam", "AB tıbbi sterilizasyon"],
    ["Ionisos — Dagneux", "Fransa", 45.85, 5.07, "Co-60 Gama", "Medikal & kozmetik"],
    ["Ionisos — Chaumesnil", "Fransa", 48.37, 4.6, "Co-60 & E-Beam", "Endüstriyel çapraz bağlama"],
    ["Synergy Health — Swindon", "İngiltere", 51.56, -1.78, "Co-60 Gama", "NHS & medikal"],
    ["BGS Beta-Gamma-Service — Wiehl", "Almanya", 50.95, 7.53, "Co-60 & E-Beam", "Polimer & tıbbi"],
    ["BGS — Saal an der Donau", "Almanya", 48.9, 11.93, "Gama & Elektron", "Otomotiv & sağlık"],
    ["Mediscan — Kremsmünster", "Avusturya", 48.05, 14.13, "Co-60 Gama", "İlaç & ambalaj"],
    ["Synergy Health — Ede", "Hollanda", 52.04, 5.66, "Co-60 Gama", "Avrupa dağıtım merkezi"],
    ["Gammaster — Etten-Leur", "Hollanda", 51.57, 4.64, "Co-60 Gama", "Medikal sterilizasyon"],
    ["Gammatom — Guanzate", "İtalya", 45.73, 9.02, "Co-60 Gama", "Tıbbi cihaz & gıda"],
    ["Aragogamma — Barselona", "İspanya", 41.66, 2.27, "Co-60 Gama", "İlaç & gıda"],
    ["Steris — Radeberg", "Almanya", 51.12, 13.92, "Co-60 Gama", "Biyoteknoloji"],
    ["Isotron — Daventry", "İngiltere", 52.26, -1.16, "Co-60 Gama", "Sağlık ürünleri"],
    ["Koga Gamma — Ibaraki", "Japonya", 36.18, 139.7, "Co-60 Gama", "Tıbbi sterilizasyon"],
    ["Radia Industry — Takasaki", "Japonya", 36.32, 139.0, "Co-60 & E-Beam", "Sanayi & medikal"],
    ["Synergy Health — Kuala Lumpur", "Malezya", 3.05, 101.55, "Co-60 Gama", "Güneydoğu Asya hub"],
    ["Steritech — Sydney", "Avustralya", -33.83, 150.92, "Co-60 Gama", "Medikal & karantina"],
    ["Steris — Shanghai", "Çin", 31.22, 121.35, "Co-60 Gama", "Asya tıbbi üretim"],
    ["CGN Dasheng — Suzhou", "Çin", 31.32, 120.6, "E-Beam & Gama", "Endüstriyel ışınlama"],
    ["BRIT / Isomed — Navi Mumbai", "Hindistan", 19.08, 73.02, "Co-60 Gama", "Gıda & medikal"],
    ["CBE Embrarad — São Paulo", "Brezilya", -23.51, -46.87, "Co-60 Gama", "Latin Amerika ana tesis"],
    ["GamWave — Durban", "Güney Afrika", -29.86, 30.98, "Co-60 Gama", "Baharat & tıbbi"],
    ["Egyptian Atomic — Kahire", "Mısır", 30.08, 31.36, "Co-60 Gama", "Ulusal ışınlama merkezi"],
    ["Sorvan — Yavne", "İsrail", 31.88, 34.74, "Co-60 Gama", "Medikal & tarım"]
  ].map((r, i) => ({
    id: `gamma-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "medium",
    source: "Küresel Endüstriyel Işınlama Envanteri (Referans)",
    description: `Teknoloji: ${r[4]} | Uygulama Alanı: ${r[5]} | Radyasyon kaynak sınıfı: Endüstriyel Sterilizasyon`,
    url: "https://www.iaea.org/topics/radiation-processing",
    metadata: { technology: r[4], sector: r[5] }
  }));

  /* -----------------------------------------------------------------
     RADYASYON İZLEME İSTASYONLARI (36 küresel sensör)
  ----------------------------------------------------------------- */
  const RADIATION_STATIONS = [
    ["NDK İstanbul İstasyonu", "İstanbul, Türkiye", 41.01, 28.98, 92],
    ["NDK Ankara İstasyonu", "Ankara, Türkiye", 39.93, 32.85, 108],
    ["NDK Mersin / Akkuyu İzleme", "Mersin, Türkiye", 36.16, 33.54, 88],
    ["NDK İzmir İstasyonu", "İzmir, Türkiye", 38.42, 27.14, 96],
    ["NDK Sinop İstasyonu", "Sinop, Türkiye", 42.02, 35.15, 84],
    ["Çernobil Yasak Bölge Sensörü", "Ukrayna", 51.39, 30.1, 410],
    ["Zaporijya İzleme Hattı", "Ukrayna", 47.51, 34.58, 128],
    ["Fukuşima Daiichi (Safecast)", "Japonya", 37.42, 141.03, 290],
    ["Tokyo Shinjuku İstasyonu", "Japonya", 35.69, 139.7, 54],
    ["Seul Ulusal Sensörü", "Güney Kore", 37.57, 126.98, 118],
    ["IAEA Viyana Merkezi", "Avusturya", 48.23, 16.42, 95],
    ["BfS Berlin İstasyonu", "Almanya", 52.52, 13.4, 86],
    ["BfS Münih İstasyonu", "Almanya", 48.14, 11.58, 112],
    ["IRSN Paris İstasyonu", "Fransa", 48.86, 2.35, 91],
    ["La Hague İzleme Noktası", "Fransa", 49.68, -1.88, 115],
    ["Sellafield Çevre İstasyonu", "İngiltere", 54.42, -3.5, 126],
    ["Londra EURDEP Sensörü", "İngiltere", 51.51, -0.13, 82],
    ["Madrid CSN İstasyonu", "İspanya", 40.42, -3.7, 119],
    ["Roma ISPRA İstasyonu", "İtalya", 41.9, 12.5, 104],
    ["Varşova PAA İstasyonu", "Polonya", 52.23, 21.01, 93],
    ["Stockholm SSM İstasyonu", "İsveç", 59.33, 18.07, 110],
    ["Helsinki STUK İstasyonu", "Finlandiya", 60.17, 24.94, 116],
    ["EPA RadNet — New York", "ABD", 40.71, -74.01, 79],
    ["EPA RadNet — Washington DC", "ABD", 38.9, -77.04, 88],
    ["EPA RadNet — Chicago", "ABD", 41.88, -87.63, 94],
    ["EPA RadNet — Denver", "ABD", 39.74, -104.99, 152],
    ["EPA RadNet — San Francisco", "ABD", 37.77, -122.42, 74],
    ["EPA RadNet — Seattle", "ABD", 47.61, -122.33, 76],
    ["Hanford Çevre İstasyonu", "Washington, ABD", 46.55, -119.49, 114],
    ["Los Alamos İstasyonu", "New Mexico, ABD", 35.88, -106.31, 168],
    ["Riyad KACST Sensörü", "Suudi Arabistan", 24.71, 46.68, 97],
    ["Abu Dabi Barakah İzleme", "BAE", 23.97, 52.26, 85],
    ["Mumbai BARC Sensörü", "Hindistan", 19.01, 72.92, 103],
    ["Pekin MEP İstasyonu", "Çin", 39.9, 116.4, 98],
    ["Şanghay İzleme İstasyonu", "Çin", 31.23, 121.47, 89],
    ["Sydney ARPANSA Sensörü", "Avustralya", -33.87, 151.21, 71]
  ].map((r, i) => {
    const nsv = r[4];
    let sev = "low";
    if (nsv >= 280) sev = "high";
    else if (nsv >= 150) sev = "medium";
    return {
      id: `rad-${i}`,
      title: `${r[0]} — ${nsv} nSv/h`,
      location: r[1],
      lat: r[2],
      lon: r[3],
      severity: sev,
      magnitude: nsv,
      source: "EPA RadNet / EURDEP / Safecast (Referans Ağı)",
      description: `Ölçülen Doz Hızı: ${nsv} nSv/h (${(nsv / 1000).toFixed(3)} µSv/h) | Normal arka plan aralığı: 50–180 nSv/h`,
      url: "https://map.safecast.org/",
      metadata: { doseNSvh: nsv, status: nsv >= 250 ? "Yükselmiş" : "Normal" }
    };
  });

  /* -----------------------------------------------------------------
     UZAY ÜSLERİ (28 gerçek küresel fırlatma merkezi)
  ----------------------------------------------------------------- */
  const SPACEPORTS = [
    ["Kennedy Space Center / Cape Canaveral", "Florida, ABD", 28.57, -80.65, "NASA / SpaceX / ULA"],
    ["Vandenberg Space Force Base", "California, ABD", 34.74, -120.57, "USSF / SpaceX"],
    ["Starbase (Boca Chica)", "Teksas, ABD", 25.99, -97.16, "SpaceX"],
    ["Wallops Flight Facility", "Virginia, ABD", 37.94, -75.47, "NASA / Rocket Lab"],
    ["Pacific Spaceport Complex (Kodiak)", "Alaska, ABD", 57.44, -152.34, "Alaska Aerospace"],
    ["Baykonur Uzay Üssü", "Kazakistan (Roscosmos)", 45.96, 63.31, "Roscosmos"],
    ["Vostoçni Uzay Üssü", "Amur, Rusya", 51.88, 128.33, "Roscosmos"],
    ["Plesetsk Uzay Üssü", "Arhangelsk, Rusya", 62.93, 40.58, "Rusya Uzay Kuvvetleri"],
    ["Guyana Uzay Merkezi (Kourou)", "Fransız Guyanası", 5.24, -52.77, "ESA / CNES / Arianespace"],
    ["Jiuquan Uydu Fırlatma Merkezi", "İç Moğolistan, Çin", 40.96, 100.3, "CNSA"],
    ["Wenchang Uzay Fırlatma Alanı", "Hainan, Çin", 19.61, 110.95, "CNSA"],
    ["Xichang Uydu Fırlatma Merkezi", "Sichuan, Çin", 28.25, 102.03, "CNSA"],
    ["Taiyuan Uydu Fırlatma Merkezi", "Shanxi, Çin", 38.85, 111.61, "CNSA"],
    ["Satish Dhawan (Sriharikota)", "Hindistan", 13.72, 80.23, "ISRO"],
    ["Tanegashima Uzay Merkezi", "Japonya", 30.4, 130.97, "JAXA"],
    ["Uchinoura Uzay Merkezi", "Japonya", 31.25, 131.08, "JAXA"],
    ["Naro Uzay Merkezi", "Güney Kore", 34.43, 127.54, "KARI / KASA"],
    ["Mahia Fırlatma Kompleksi (LC-1)", "Yeni Zelanda", -39.26, 177.86, "Rocket Lab"],
    ["Andøya Spaceport", "Norveç", 69.29, 16.02, "Isar Aerospace / ESA"],
    ["Esrange Uzay Merkezi", "İsveç", 67.89, 21.1, "SSC"],
    ["SaxaVord Spaceport", "İskoçya, İngiltere", 60.82, -0.77, "SaxaVord"],
    ["Alcântara Fırlatma Merkezi", "Brezilya", -2.37, -44.4, "FAB / AEB"],
    ["Palmachim Hava/Uzay Üssü", "İsrail", 31.89, 34.69, "ISA"],
    ["Semnan Uzay Merkezi", "İran", 35.23, 53.92, "İran Uzay Ajansı"],
    ["Sohae Uydu Fırlatma İstasyonu", "Kuzey Kore", 39.66, 124.71, "NADA"],
    ["Woomera Test Sahası", "Avustralya", -30.95, 136.53, "Avustralya Uzay Ajansı"],
    ["Spaceport America", "New Mexico, ABD", 32.99, -106.97, "Virgin Galactic"],
    ["Somali / Broglio (San Marco)", "Kenya", -2.94, 40.21, "ASI"]
  ].map((r, i) => ({
    id: `spc-ref-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "medium",
    source: "Küresel Uzay Üsleri Veri Seti",
    description: `Uzay Fırlatma Merkezi | Ana İşletici: ${r[4]}`,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(r[0].replace(/ /g, "_"))}`,
    metadata: { operator: r[4] }
  }));

  /* -----------------------------------------------------------------
     DEPOLAMA TESİSLERİ — STRATEJİK PETROL & LNG (32 merkez)
  ----------------------------------------------------------------- */
  const STORAGE_FACILITIES = [
    ["BOTAŞ Tuz Gölü Doğalgaz Deposu", "Aksaray, Türkiye", 38.69, 33.48, "5.4 milyar m³ hedef", "Yeraltı Doğalgaz"],
    ["BOTAŞ Silivri Doğalgaz Deposu", "İstanbul, Türkiye", 41.05, 28.25, "4.6 milyar m³", "Yeraltı Doğalgaz"],
    ["BOTAŞ Marmara Ereğlisi LNG", "Tekirdağ, Türkiye", 40.96, 27.95, "255.000 m³ LNG", "LNG Terminali"],
    ["Ceyhan Deniz Terminali", "Adana, Türkiye", 36.88, 35.95, "7+ milyon varil", "Ham Petrol Hub"],
    ["Cushing Petrol Hub", "Oklahoma, ABD", 35.98, -96.77, "90+ milyon varil", "WTI Ana Depo"],
    ["SPR Bryan Mound", "Teksas, ABD", 28.92, -95.38, "254 milyon varil", "ABD Stratejik Rezerv"],
    ["SPR Big Hill", "Teksas, ABD", 29.74, -94.24, "170 milyon varil", "ABD Stratejik Rezerv"],
    ["SPR West Hackberry", "Louisiana, ABD", 30.01, -93.41, "227 milyon varil", "ABD Stratejik Rezerv"],
    ["SPR Bayou Choctaw", "Louisiana, ABD", 30.25, -91.32, "76 milyon varil", "ABD Stratejik Rezerv"],
    ["Sabine Pass LNG", "Louisiana, ABD", 29.74, -93.88, "4.5 Bcf/gün", "LNG İhracat"],
    ["Rotterdam Europoort Terminali", "Hollanda", 51.95, 4.12, "30+ milyon m³", "Avrupa Ana Hub"],
    ["Antwerp Petrokimya Deposu", "Belçika", 51.28, 4.32, "10+ milyon m³", "Avrupa Hub"],
    ["Fujairah Petrol Depolama", "BAE", 25.12, 56.36, "65+ milyon varil", "Küresel Bunkering Hub"],
    ["Ras Tanura Terminali", "Suudi Arabistan", 26.64, 50.16, "50+ milyon varil", "Dünyanın En Büyük İhracat Terminali"],
    ["Kharg Adası Terminali", "İran", 29.24, 50.32, "28 milyon varil", "İran Ana İhracat"],
    ["Jurong Adası / Singapur Hub", "Singapur", 1.27, 103.7, "140+ milyon varil", "Asya Fiyatlama Hub"],
    ["Zhoushan Stratejik Rezervi", "Çin", 30.03, 122.21, "40+ milyon varil", "Çin SPR"],
    ["Qingdao Petrol Deposu", "Çin", 36.04, 120.23, "25+ milyon varil", "Çin SPR"],
    ["Dalian Petrol Deposu", "Çin", 38.94, 121.84, "30+ milyon varil", "Çin SPR"],
    ["Chiba / Kiire Petrol Terminali", "Japonya", 31.38, 130.55, "45 milyon varil", "Japonya SPR"],
    ["Yeosu / Ulsan SPR", "Güney Kore", 34.81, 127.76, "30+ milyon varil", "Güney Kore SPR"],
    ["Ras Laffan LNG Kompleksi", "Katar", 25.91, 51.55, "77 milyon ton/yıl", "Dünyanın En Büyük LNG Üssü"],
    ["Sullom Voe Terminali", "İskoçya, İngiltere", 60.46, -1.28, "9 milyon varil", "Kuzey Denizi Hub"],
    ["Wilhelmshaven LNG & SPR", "Almanya", 53.55, 8.15, "Stratejik FSRU", "Almanya Enerji Hub"],
    ["Novorossiysk Terminali", "Rusya", 44.71, 37.82, "20+ milyon varil", "Karadeniz İhracat"],
    ["Primorsk Petrol Terminali", "Rusya", 60.35, 28.69, "18+ milyon varil", "Baltık İhracat"],
    ["Visakhapatnam SPR", "Hindistan", 17.69, 83.22, "9.7 milyon varil", "Hindistan SPR"],
    ["Mangalore SPR", "Hindistan", 12.93, 74.82, "11 milyon varil", "Hindistan SPR"],
    ["Saldanha Bay Stratejik Depo", "Güney Afrika", -33.03, 17.99, "45 milyon varil", "Afrika Ana Rezerv"],
    ["St. Eustatius Terminali", "Karayipler", 17.49, -62.99, "14 milyon varil", "Atlantik Aktarma"],
    ["Sidi Kerir (SUMED)", "Mısır", 31.03, 29.63, "16 milyon varil", "Akdeniz Terminali"],
    ["Fos-sur-Mer LNG & Petrol", "Fransa", 43.42, 4.92, "Akdeniz Ana Hub", "LNG & Ham Petrol"]
  ].map((r, i) => ({
    id: `stor-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "medium",
    source: "Küresel Enerji Depolama Envanteri",
    description: `Tür: ${r[5]} | Kapasite: ${r[4]}`,
    url: "https://www.iea.org/data-and-statistics",
    metadata: { capacity: r[4], facilityType: r[5] }
  }));

  /* -----------------------------------------------------------------
     YAPAY ZEKA / HYPERSCALE VERİ MERKEZLERİ (32 küresel küme)
  ----------------------------------------------------------------- */
  const AI_DATACENTERS = [
    ["Northern Virginia (Ashburn / Data Center Alley)", "Virginia, ABD", 39.04, -77.49, "3.500+ MW", "AWS, Microsoft, Google, Meta"],
    ["Memphis Colossus (xAI)", "Tennessee, ABD", 35.06, -90.15, "200.000+ GPU", "xAI"],
    ["Dallas–Fort Worth Kümesi", "Teksas, ABD", 32.89, -96.95, "1.100+ MW", "Microsoft, QTS, Digital Realty"],
    ["Phoenix Hyperscale Bölgesi", "Arizona, ABD", 33.39, -111.83, "1.000+ MW", "Google, Meta, TSMC ekosistemi"],
    ["Columbus / New Albany AI Kampüsü", "Ohio, ABD", 40.08, -82.81, "850+ MW", "AWS, Google, Meta, Intel"],
    ["Santa Clara / Silicon Valley", "California, ABD", 37.35, -121.95, "650+ MW", "Equinix, NVIDIA, CoreSite"],
    ["Des Moines / Altoona", "Iowa, ABD", 41.64, -93.46, "750+ MW", "Microsoft, Meta, Apple"],
    ["Quincy / Columbia Basin", "Washington, ABD", 47.23, -119.85, "600+ MW", "Microsoft, Yahoo, Vantage"],
    ["Londra / Slough Trading Estate", "İngiltere", 51.52, -0.63, "1.100+ MW", "Equinix, AWS, Google, Virtus"],
    ["Frankfurt (FLAP-D)", "Almanya", 50.11, 8.68, "1.050+ MW", "DE-CIX, Equinix, Digital Realty"],
    ["Amsterdam / Schiphol", "Hollanda", 52.37, 4.9, "720+ MW", "AMS-IX, Microsoft, Google"],
    ["Dublin Hyperscale Kümesi", "İrlanda", 53.35, -6.26, "980+ MW", "AWS, Microsoft, Google, Meta"],
    ["Paris / Saint-Denis", "Fransa", 48.94, 2.36, "650+ MW", "OVH, Equinix, AWS, Mistral AI"],
    ["Stockholm / Luleå", "İsveç", 65.58, 22.15, "450+ MW (Yeşil)", "Meta, AWS, Microsoft"],
    ["Milano / Caldera", "İtalya", 45.47, 9.1, "320+ MW", "AWS, Google, Microsoft"],
    ["Madrid / Alcalá Bölgesi", "İspanya", 40.42, -3.7, "380+ MW", "AWS, Google, Equinix"],
    ["Varşova Veri Merkezi Kümesi", "Polonya", 52.23, 21.01, "240+ MW", "Microsoft, Google, Equinix"],
    ["İstanbul / Gebze–Tuzla Teknoloji Hattı", "Türkiye", 40.82, 29.43, "180+ MW", "Turkcell, Vodafone, Equinix IL2"],
    ["Dubai / Jebel Ali", "BAE", 25.06, 55.14, "350+ MW", "Microsoft, AWS, G42, Khazna"],
    ["Abu Dabi / Masdar AI Kampüsü", "BAE", 24.43, 54.61, "400+ MW", "G42, Core42, Microsoft"],
    ["Dammam / Riyad Cloud Bölgesi", "Suudi Arabistan", 24.71, 46.68, "300+ MW", "Google, Oracle, Alat, Aramco"],
    ["Mumbai / Navi Mumbai", "Hindistan", 19.07, 73.01, "580+ MW", "AWS, Yotta, NTT, Equinix"],
    ["Haydarabad Cloud Hub", "Hindistan", 17.39, 78.49, "310+ MW", "Microsoft, AWS, Google"],
    ["Singapur Veri Merkezi Kümesi", "Singapur", 1.35, 103.82, "1.000+ MW", "Google, Meta, AWS, Equinix"],
    ["Johor Bahru (AI Taşma Merkezi)", "Malezya", 1.49, 103.74, "900+ MW", "NVIDIA/YTL, Microsoft, ByteDance"],
    ["Tokyo / Inzai Kampüsü", "Japonya", 35.83, 140.15, "1.100+ MW", "AWS, Google, NTT, Microsoft"],
    ["Osaka / Kansai Bölgesi", "Japonya", 34.69, 135.5, "420+ MW", "AWS, Equinix, Digital Realty"],
    ["Seul / Incheon Bölgesi", "Güney Kore", 37.56, 126.97, "520+ MW", "Naver, Kakao, Microsoft, AWS"],
    ["Pekin / Zhangjiakou Kümesi", "Çin", 40.77, 114.88, "1.500+ MW", "Alibaba, ByteDance, Tencent"],
    ["Şanghay / Yangtze Delta", "Çin", 31.23, 121.47, "1.200+ MW", "Alibaba, Tencent, GDS"],
    ["Sydney Hyperscale", "Avustralya", -33.87, 151.1, "700+ MW", "AWS, Microsoft, AirTrunk, NEXTDC"],
    ["São Paulo / Barueri", "Brezilya", -23.51, -46.88, "480+ MW", "AWS, Google, Oracle, Ascenty"]
  ].map((r, i) => ({
    id: `aidc-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "medium",
    source: "Küresel AI / Hyperscale Altyapı Verisi",
    description: `Tahmini Güç/Kapasite: ${r[4]} | Ana Operatörler: ${r[5]}`,
    url: "https://www.datacentermap.com/",
    metadata: { capacity: r[4], operators: r[5] }
  }));

  /* -----------------------------------------------------------------
     STRATEJİK SU YOLLARI — CHOKEPOINTS (18 boğaz ve kanal)
  ----------------------------------------------------------------- */
  const CHOKEPOINTS = [
    ["İstanbul Boğazı (Bosporus)", "Türkiye", 41.12, 29.07, "41.000+ gemi/yıl • ~2.4M varil/gün", "Yüksek", "Karadeniz'in Akdeniz'e açılan tek deniz kapısı; Montrö rejimi."],
    ["Çanakkale Boğazı (Dardanelles)", "Türkiye", 40.15, 26.4, "42.000+ gemi/yıl", "Yüksek", "Marmara–Ege bağlantısı; tahıl ve enerji sevkiyatının kilidi."],
    ["Hürmüz Boğazı", "İran / Umman", 26.57, 56.25, "~20.5M varil petrol/gün (%21 küresel)", "Kritik", "Dünyanın en kritik enerji darboğazı; Katar LNG ihracatı."],
    ["Süveyş Kanalı", "Mısır", 30.58, 32.34, "Küresel ticaretin ~%12'si", "Kritik", "Avrupa–Asya arasındaki en kısa deniz yolu; Kızıldeniz krizi hassasiyeti."],
    ["Bab el-Mandeb Boğazı", "Yemen / Cibuti / Eritre", 12.58, 43.33, "~6.2M varil/gün • Süveyş girişi", "Kritik", "Kızıldeniz–Hint Okyanusu kapısı; yüksek asimetrik tehdit."],
    ["Malakka Boğazı", "Singapur / Malezya / Endonezya", 2.5, 101.2, "90.000+ gemi/yıl • ~16M varil/gün", "Kritik", "Çin, Japonya ve Kore'nin enerji ve ticaret yaşam hattı."],
    ["Panama Kanalı", "Panama", 9.08, -79.68, "14.000+ gemi/yıl (%5 küresel)", "Yüksek", "Atlantik–Pasifik bağlantısı; kuraklık nedeniyle geçiş kısıtları."],
    ["Cebelitarık Boğazı", "İspanya / Fas", 35.96, -5.5, "100.000+ gemi/yıl", "Orta", "Akdeniz–Atlantik kapısı."],
    ["Dover / Manş Boğazı", "İngiltere / Fransa", 51.05, 1.45, "150.000+ gemi/yıl", "Orta", "Dünyanın en yoğun deniz trafiği şeritlerinden biri."],
    ["Danimarka Boğazları", "Danimarka / İsveç", 55.3, 10.9, "~3.2M varil petrol/gün", "Yüksek", "Baltık Denizi–Kuzey Denizi bağlantısı."],
    ["Tayvan Boğazı", "Tayvan / Çin", 24.5, 119.5, "Küresel konteyner filosunun ~%50'si", "Kritik", "Küresel yarı iletken ve ticaret tedarik zinciri kilidi."],
    ["Sunda Boğazı", "Endonezya", -6.08, 105.66, "Malakka alternatifi", "Orta", "Java Denizi–Hint Okyanusu geçişi."],
    ["Lombok Boğazı", "Endonezya", -8.55, 115.72, "Derin su süpertanker rotası", "Orta", "VLCC gemiler için Malakka alternatifi."],
    ["Ümit Burnu", "Güney Afrika", -34.36, 18.47, "Süveyş baypas koridoru", "Orta", "Kızıldeniz kesintilerinde trafiğin aktığı güney koridor."],
    ["Kerç Boğazı", "Rusya / Ukrayna (Kırım)", 45.32, 36.6, "Azak Denizi girişi", "Kritik", "Aktif çatışma hattına yakın kritik geçit."],
    ["Tsugaru Boğazı", "Japonya", 41.5, 140.6, "Japon Denizi–Pasifik", "Orta", "Doğu Asya askeri ve ticari geçiş noktası."],
    ["Bering Boğazı", "ABD / Rusya", 65.78, -168.97, "Arktik–Pasifik kapısı", "Düşük", "Kuzey Deniz Yolu'nun Pasifik girişi."],
    ["Macellan Boğazı", "Şili", -53.5, -70.6, "Panama alternatifi", "Düşük", "Güney Amerika güney geçiş koridoru."]
  ].map((r, i) => ({
    id: `chk-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: r[5] === "Kritik" ? "critical" : r[5] === "Yüksek" ? "high" : r[5] === "Orta" ? "medium" : "low",
    source: "Küresel Deniz Stratejisi Veri Seti",
    description: `Akış: ${r[4]} | Risk: ${r[5]} — ${r[6]}`,
    url: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints",
    metadata: { flow: r[4], risk: r[5] }
  }));

  /* -----------------------------------------------------------------
     EKONOMİK MERKEZLER (30 küresel finans merkezi)
  ----------------------------------------------------------------- */
  const ECONOMIC_CENTERS = [
    ["New York (NYSE / Nasdaq)", "ABD", 40.71, -74.01, "Dünya #1 Finans Merkezi", "S&P 500 / Dow Jones"],
    ["Londra (LSE)", "İngiltere", 51.51, -0.09, "Dünya #2 / FX Hub", "FTSE 100"],
    ["Tokyo (TSE)", "Japonya", 35.68, 139.77, "Asya Ana Finans Merkezi", "Nikkei 225"],
    ["Şanghay (SSE)", "Çin", 31.23, 121.49, "Çin Anakara Finans Hub", "SSE Composite"],
    ["Hong Kong (HKEX)", "Hong Kong", 22.28, 114.16, "Asya Sermaye Kapısı", "Hang Seng"],
    ["Singapur (SGX)", "Singapur", 1.28, 103.85, "Güneydoğu Asya Hub", "STI"],
    ["Frankfurt (Deutsche Börse / ECB)", "Almanya", 50.11, 8.68, "Avro Bölgesi Merkezi", "DAX 40"],
    ["İstanbul (Borsa İstanbul / İFM)", "Türkiye", 41.0, 29.1, "Avrasya Bölgesel Finans Merkezi", "BIST 100"],
    ["Paris (Euronext Paris)", "Fransa", 48.87, 2.34, "AB Sermaye Merkezi", "CAC 40"],
    ["Zürih (SIX)", "İsviçre", 47.37, 8.54, "Küresel Varlık Yönetimi", "SMI"],
    ["Amsterdam (Euronext)", "Hollanda", 52.37, 4.9, "Avrupa Hisse İşlem Hub", "AEX"],
    ["Şikago (CME Group)", "ABD", 41.88, -87.63, "Küresel Türev & Emtia Hub", "CME Futures"],
    ["San Francisco / Silikon Vadisi", "ABD", 37.77, -122.42, "Teknoloji & VC Başkenti", "Nasdaq Tech"],
    ["Toronto (TSX)", "Kanada", 43.65, -79.38, "Maden & Finans Merkezi", "S&P/TSX"],
    ["Dubai (DIFC)", "BAE", 25.21, 55.28, "MENA Finans Merkezi", "DFM"],
    ["Riyad (Tadawul)", "Suudi Arabistan", 24.71, 46.68, "Körfez Enerji & Sermaye", "TASI"],
    ["Doha (QSE)", "Katar", 25.29, 51.53, "LNG & Fon Merkezi", "QE Index"],
    ["Mumbai (BSE / NSE)", "Hindistan", 18.93, 72.83, "Güney Asya Finans Hub", "SENSEX / NIFTY"],
    ["Seul (KRX)", "Güney Kore", 37.52, 126.92, "Teknoloji & İhracat Hub", "KOSPI"],
    ["Shenzhen (SZSE)", "Çin", 22.54, 114.06, "Teknoloji & Donanım", "SZSE Component"],
    ["Pekin (Merkez Bankaları)", "Çin", 39.91, 116.36, "Politika & Bankacılık", "PBOC"],
    ["Sydney (ASX)", "Avustralya", -33.87, 151.21, "Pasifik Emtia & Finans", "ASX 200"],
    ["Milano (Borsa Italiana)", "İtalya", 45.46, 9.18, "Güney Avrupa Finans", "FTSE MIB"],
    ["Madrid (BME)", "İspanya", 40.42, -3.69, "İberya & LATAM Köprüsü", "IBEX 35"],
    ["Stockholm (Nasdaq Nordic)", "İsveç", 59.33, 18.07, "İskandinav Finans Hub", "OMX"],
    ["São Paulo (B3)", "Brezilya", -23.55, -46.63, "Güney Amerika #1", "Ibovespa"],
    ["Meksiko (BMV)", "Meksika", 19.43, -99.17, "Nearshoring & Ticaret Hub", "IPC"],
    ["Johannesburg (JSE)", "Güney Afrika", -26.11, 28.05, "Afrika #1 Finans Merkezi", "JSE Top 40"],
    ["Tel Aviv (TASE)", "İsrail", 32.06, 34.77, "Yüksek Teknoloji Hub", "TA-35"],
    ["Moskova (MOEX)", "Rusya", 55.75, 37.62, "Yaptırım Altındaki Piyasa", "MOEX"]
  ].map((r, i) => ({
    id: `eco-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "low",
    source: "GFCI / Küresel Finans Merkezleri Verisi",
    description: `Rol: ${r[4]} | Gösterge Endeks: ${r[5]}`,
    url: "https://www.longfinance.net/programmes/financial-centre-futures/global-financial-centres-index/",
    metadata: { role: r[4], index: r[5] }
  }));

  /* -----------------------------------------------------------------
     KRİTİK MİNERALLER (30 küresel maden sahası)
  ----------------------------------------------------------------- */
  const CRITICAL_MINERALS = [
    ["Eskişehir Beylikova (NTE)", "Eskişehir, Türkiye", 39.68, 31.19, "Nadir Toprak Elementleri", "Dünyanın en büyük 2. rezervi"],
    ["Kırka Bor İşletmesi", "Eskişehir, Türkiye", 39.29, 30.52, "Bor (Stratejik Mineral)", "Küresel rezerv lideri"],
    ["Salar de Atacama", "Şili", -23.5, -68.33, "Lityum", "Dünyanın en yüksek verimli tuz gölü"],
    ["Salar de Uyuni", "Bolivya", -20.13, -67.49, "Lityum", "En büyük bilinen lityum rezervi"],
    ["Hombre Muerto", "Arjantin", -25.43, -67.07, "Lityum", "Lityum üçgeni ana üretici"],
    ["Greenbushes Madeni", "Batı Avustralya", -33.86, 116.06, "Lityum (Spodumen)", "Dünyanın en büyük sert kaya lityum madeni"],
    ["Pilgangoora", "Batı Avustralya", -21.03, 118.91, "Lityum", "Küresel dev tedarikçi"],
    ["Thacker Pass", "Nevada, ABD", 41.7, -118.08, "Lityum", "Kuzey Amerika'nın en büyük projesi"],
    ["Silver Peak", "Nevada, ABD", 37.75, -117.63, "Lityum", "ABD aktif lityum üreticisi"],
    ["Kolwezi / Katanga Kuşağı", "Kongo DC (DRC)", -10.72, 25.47, "Kobalt & Bakır", "Küresel kobaltın ~%70'i"],
    ["Tenke Fungurume", "Kongo DC (DRC)", -10.61, 26.13, "Kobalt & Bakır", "Dev kobalt-bakır sahası"],
    ["Manono Lityum Sahası", "Kongo DC (DRC)", -7.3, 27.42, "Lityum & Kalay", "Büyük sert kaya kaynağı"],
    ["Bayan Obo", "İç Moğolistan, Çin", 41.8, 109.96, "Nadir Toprak Elementleri", "Dünyanın en büyük aktif NTE madeni"],
    ["Mountain Pass", "California, ABD", 35.47, -115.53, "Nadir Toprak Elementleri", "Batı yarımküredeki ana NTE madeni"],
    ["Mount Weld", "Batı Avustralya", -28.86, 122.55, "Nadir Toprak Elementleri", "Lynas ana üretim sahası"],
    ["Escondida", "Şili", -24.27, -69.07, "Bakır", "Dünyanın en büyük bakır madeni"],
    ["Grasberg", "Papua, Endonezya", -4.05, 137.11, "Bakır & Altın", "Yüksek tenörlü dev rezerv"],
    ["Morowali Nikel Kompleksi", "Sulawesi, Endonezya", -2.83, 122.17, "Nikel (Batarya)", "Küresel EV nikel merkezi"],
    ["Weda Bay", "Halmahera, Endonezya", 0.45, 127.95, "Nikel & Kobalt", "Büyük sanayi kompleksi"],
    ["Norilsk–Talnakh", "Sibirya, Rusya", 69.35, 88.2, "Nikel & Paladyum", "Küresel paladyum lideri"],
    ["Sudbury Havzası", "Ontario, Kanada", 46.49, -81.0, "Nikel & Bakır", "Stratejik Kuzey Amerika havzası"],
    ["Cigar Lake", "Saskatchewan, Kanada", 58.07, -104.54, "Uranyum", "Dünyanın en yüksek tenörlü uranyum madeni"],
    ["Olympic Dam", "Güney Avustralya", -30.44, 136.89, "Uranyum, Bakır, Altın", "Dev polimetalik yatak"],
    ["Arlit Uranyum Sahası", "Nijer", 18.74, 7.39, "Uranyum", "Avrupa nükleer tedariki"],
    ["Kazzak / Chu-Sarysu", "Kazakistan", 44.5, 67.5, "Uranyum", "Küresel uranyum üretiminin ~%40'ı"],
    ["Kiruna", "İsveç", 67.85, 20.22, "Demir & NTE", "AB'nin yeni büyük NTE keşfi"],
    ["Balama Grafit Madeni", "Mozambik", -13.34, 38.61, "Grafit (Anot)", "Batarya grafit tedariki"],
    ["Bikita", "Zimbabve", -19.95, 31.43, "Lityum", "Afrika'nın en eski lityum madeni"],
    ["Carajás", "Brezilya", -6.07, -50.17, "Demir, Bakır, Mangan", "Dev mineral kompleksi"],
    ["Muzarabani / Bushveld", "Güney Afrika", -25.6, 27.2, "Platin Grubu (PGM)", "Küresel platinin ~%70'i"]
  ].map((r, i) => ({
    id: `min-${i}`,
    title: `${r[0]} (${r[4]})`,
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: r[4].includes("Uranyum") || r[4].includes("Kobalt") || r[4].includes("Nadir") ? "high" : "medium",
    source: "USGS Mineral Commodity Summaries (Referans)",
    description: `Mineral: ${r[4]} | Stratejik Not: ${r[5]}`,
    url: "https://www.usgs.gov/centers/national-minerals-information-center",
    metadata: { mineral: r[4], note: r[5] }
  }));

  /* -----------------------------------------------------------------
     NAVİGASYON MÜDAHALESİ — GPS JAMMING & SPOOFING (16 yoğunluk bölgesi)
  ----------------------------------------------------------------- */
  const GPS_JAMMING = [
    ["Doğu Akdeniz (Kıbrıs / Lübnan / İsrail Hattı)", "Doğu Akdeniz", 33.8, 34.4, 240, "high", "Sivil havacılıkta sürekli GNSS spoofing ve sinyal kaybı raporları."],
    ["Karadeniz (Kırım / Krasnodar / Sinop Açıkları)", "Karadeniz", 43.9, 34.6, 290, "high", "Yoğun elektronik harp ve AIS/GPS sapması gözlemleniyor."],
    ["Baltık Denizi / Kaliningrad Çevresi", "Baltık", 54.9, 20.4, 260, "high", "Polonya, İsveç ve Baltık ülkelerinde geniş çaplı uçuş GPS karıştırması."],
    ["Kuzey Finlandiya / Norveç Sınırı (Arktik)", "İskandinavya", 68.8, 28.5, 220, "high", "Kola Yarımadası kaynaklı tekrarlayan GNSS kesintileri."],
    ["Kızıldeniz & Bab el-Mandeb", "Orta Doğu", 14.2, 42.3, 210, "high", "Deniz trafiği üzerinde GPS spoofing ve AIS hayalet konumları."],
    ["Basra Körfezi / Hürmüz Yaklaşımı", "Orta Doğu", 26.2, 55.2, 180, "medium", "Tanker ve ticari uçuşlarda periyodik navigasyon anomalileri."],
    ["Doğu Ukrayna Cephe Hattı", "Ukrayna", 48.4, 37.9, 270, "critical", "Aktif askeri elektronik harp ve geniş bant jamming."],
    ["Suriye–Irak Sınır Kuşağı", "Orta Doğu", 34.7, 40.9, 230, "high", "Askeri hava operasyonları kaynaklı yüksek sinyal bozulması."],
    ["Tahran ve Merkezi İran Hava Sahası", "İran", 35.6, 51.4, 180, "medium", "Uçuş rotalarında dönemsel GNSS kaymaları."],
    ["Güney Kafkasya / Ermenistan–Azerbaycan", "Kafkasya", 40.2, 46.2, 150, "medium", "Bölgesel sınır hattında ara sıra karıştırma tespitleri."],
    ["Kore Yarımadası (DMZ Hattı)", "Kore", 37.95, 126.9, 170, "high", "İncheon/Seul uçuşlarını etkileyen periyodik GPS müdahalesi."],
    ["Güney Çin Denizi (Spratly Adaları)", "Asya-Pasifik", 10.2, 114.3, 220, "medium", "Askeri adacık üsleri çevresinde deniz/hava spoofing raporları."],
    ["St. Petersburg / Finlandiya Körfezi", "Rusya", 59.95, 29.8, 190, "high", "Liman ve havaalanı yaklaşmalarında yoğun GNSS gürültüsü."],
    ["Moskova Çevresi", "Rusya", 55.75, 37.62, 170, "high", "Şehir merkezinde kalıcı konum kaydırma (spoofing)."],
    ["Libya / Trablus–Sirte Hattı", "Kuzey Afrika", 32.1, 15.1, 160, "medium", "Deniz koridorlarında aralıklı sinyal zayıflaması."],
    ["Sudan / Hartum Çevresi", "Doğu Afrika", 15.6, 32.5, 160, "medium", "Çatışma bölgesi üzerinde sivil uçuş kısıtları ve müdahale."]
  ].map((r, i) => ({
    id: `gps-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    radiusKm: r[4],
    severity: r[5],
    source: "GPSJAM / OPSGROUP GNSS İzleme (Referans)",
    description: `${r[6]} (Etki Yarıçapı: ~${r[4]} km)`,
    url: "https://gpsjam.org/",
    metadata: { radiusKm: r[4] }
  }));

  /* -----------------------------------------------------------------
     YAPTIRIMLAR — KÜRESEL REJİMLER (18 bölge)
  ----------------------------------------------------------------- */
  const SANCTIONS = [
    ["Rusya Federasyonu", "Avrasya", 55.75, 37.62, 550, "ABD OFAC, AB, UK, G7", "Finans, enerji tavan fiyatı, savunma, teknoloji ihracat yasakları."],
    ["İran", "Orta Doğu", 32.43, 53.69, 420, "ABD OFAC, AB, BM (kısmi)", "Petrol ihracatı, bankacılık (SWIFT), nükleer/füze programı."],
    ["Kuzey Kore", "Doğu Asya", 40.34, 127.51, 240, "BM, ABD, AB", "Kapsamlı ticaret, kömür, petrol, silah ve kripto kısıtlamaları."],
    ["Suriye", "Orta Doğu", 34.8, 38.99, 210, "ABD (Caesar), AB", "Rejim/kurumsal kısıtlamalar ve yeniden yapılanma yaptırımları."],
    ["Belarus", "Doğu Avrupa", 53.71, 27.95, 220, "ABD, AB, UK", "Potasyum, finans, havacılık ve çift kullanımlı teknoloji."],
    ["Venezuela", "Güney Amerika", 6.42, -66.59, 300, "ABD OFAC, AB", "Devlet petrol/altın şirketleri ve seçilmiş kişi kısıtlamaları."],
    ["Küba", "Karayipler", 21.52, -77.78, 190, "ABD OFAC", "Kapsamlı ticari ve finansal ambargo."],
    ["Myanmar", "Güneydoğu Asya", 21.92, 95.96, 260, "ABD, AB, UK", "Askeri cunta, devlet işletmeleri ve silah ambargosu."],
    ["Sudan", "Doğu Afrika", 15.5, 30.2, 300, "ABD, AB, BM", "Silah ambargosu ve çatışma aktörlerine hedefli yaptırımlar."],
    ["Güney Sudan", "Doğu Afrika", 6.87, 31.3, 210, "BM, ABD, AB", "Silah ambargosu ve mal varlığı dondurma."],
    ["Libya", "Kuzey Afrika", 26.33, 17.22, 270, "BM, AB", "Silah ambargosu ve petrol kaçakçılığı kısıtları."],
    ["Somali", "Doğu Afrika", 5.15, 46.2, 230, "BM, ABD, AB", "El-Şebab finansman ağı ve silah kısıtlamaları."],
    ["Yemen (Husi Kontrol Hattı)", "Orta Doğu", 15.37, 44.19, 200, "BM, ABD, AB", "Kızıldeniz saldırıları kaynaklı denizcilik/kişi yaptırımları."],
    ["Kırım ve İşgal Altı Doğu Ukrayna", "Doğu Avrupa", 45.1, 34.4, 190, "ABD, AB, G7", "Tam yatırım, liman ve ticaret yasağı."],
    ["Mali", "Batı Afrika", 17.57, -3.99, 250, "AB, ECOWAS (dönemsel)", "Darbe ve güvenlik aktörlerine yönelik kısıtlamalar."],
    ["Zimbabve", "Güney Afrika", -19.01, 29.15, 210, "ABD, AB, UK", "Seçilmiş kamu/özel kişi ve kurum kısıtlamaları."],
    ["Nikaragua", "Orta Amerika", 12.86, -85.21, 160, "ABD, AB", "Siyasi/finansal kurumlara hedefli yaptırımlar."],
    ["Orta Afrika Cumhuriyeti", "Orta Afrika", 6.61, 20.94, 210, "BM, AB", "Silah ambargosu ve doğal kaynak ticareti denetimi."]
  ].map((r, i) => ({
    id: `sanc-${i}`,
    title: `${r[0]} — Yaptırım Rejimi`,
    location: r[1],
    lat: r[2],
    lon: r[3],
    radiusKm: r[4],
    severity: i < 5 ? "critical" : "high",
    source: "OFAC / AB / BM Yaptırım Listeleri (Özet)",
    description: `Uygulayıcı: ${r[5]} | Kapsam: ${r[6]}`,
    url: "https://sanctionssearch.ofac.treas.gov/",
    metadata: { authority: r[5], scope: r[6] }
  }));

  /* -----------------------------------------------------------------
     SANAYİ FAALİYETİ — AĞIR SANAYİ & ÜRETİM KUŞAKLARI (28 bölge)
  ----------------------------------------------------------------- */
  const INDUSTRIAL_ACTIVITY = [
    ["Marmara Sanayi Kuşağı (Kocaeli–Bursa–İstanbul)", "Türkiye", 40.76, 29.92, "Otomotiv, petrokimya, çelik, beyaz eşya"],
    ["İskenderun–Payas Çelik & Liman Bölgesi", "Türkiye", 36.68, 36.2, "Ağır demir-çelik ve enerji"],
    ["İzmir–Aliağa Petrokimya & Rafineri", "Türkiye", 38.8, 26.97, "Rafineri, petrokimya, çelik"],
    ["Ruhr Havzası (Duisburg–Essen–Dortmund)", "Almanya", 51.45, 7.01, "Ağır sanayi, çelik, makine"],
    ["Stuttgart–Münih Otomotiv Hattı", "Almanya", 48.78, 9.18, "Otomotiv, hassas mühendislik"],
    ["Po Vadisi (Torino–Milano–Bologna)", "İtalya", 45.07, 9.69, "Otomotiv, makine, kimya"],
    ["Rotterdam–Antwerp Kimya Kümesi", "Hollanda / Belçika", 51.6, 4.25, "Avrupa'nın en büyük petrokimya havzası"],
    ["Toulouse Havacılık Merkezi", "Fransa", 43.6, 1.44, "Havacılık (Airbus)"],
    ["İnci Nehri Deltası (Shenzhen–Guangzhou)", "Çin", 22.9, 113.5, "Dünya elektronik & imalat merkezi"],
    ["Yangtze Nehri Deltası (Şanghay–Suzhou–Ningbo)", "Çin", 31.1, 120.9, "Otomotiv, yarı iletken, gemi inşa"],
    ["Bohai Körfezi (Tianjin–Tangshan)", "Çin", 39.1, 117.5, "Çelik, kimya, ağır makine"],
    ["Chongqing İç Sanayi Merkezi", "Çin", 29.56, 106.55, "EV otomotiv, elektronik"],
    ["Tokyo–Yokohama (Keihin)", "Japonya", 35.48, 139.68, "Elektronik, otomotiv, rafineri"],
    ["Osaka–Kobe (Hanshin)", "Japonya", 34.69, 135.3, "Çelik, gemi inşa, kimya"],
    ["Ulsan–Busan Ağır Sanayi Kuşağı", "Güney Kore", 35.54, 129.31, "Gemi inşa, otomotiv, petrokimya"],
    ["Hsinchu Yarı İletken Vadisi", "Tayvan", 24.78, 121.0, "Küresel ileri çip (TSMC) üretimi"],
    ["Gujarat (Ahmedabad–Jamnagar)", "Hindistan", 22.47, 70.06, "Dünyanın en büyük rafineri kompleksi"],
    ["Chennai Otomotiv & Elektronik Hub", "Hindistan", 13.08, 80.27, "Otomotiv, akıllı telefon montaj"],
    ["Houston Enerji & Petrokimya Koridoru", "Teksas, ABD", 29.73, -95.15, "Rafineri, petrokimya, uzay"],
    ["Rust Belt (Detroit–Cleveland–Pittsburgh)", "ABD", 42.33, -83.05, "Otomotiv, çelik, savunma"],
    ["Seattle / Puget Sound Havacılık", "Washington, ABD", 47.6, -122.33, "Havacılık (Boeing)"],
    ["Monterrey Nearshoring Merkezi", "Meksika", 25.68, -100.32, "Otomotiv, EV, beyaz eşya"],
    ["São Paulo ABC Sanayi Kuşağı", "Brezilya", -23.68, -46.53, "Otomotiv, kimya, çelik"],
    ["Jubail & Yanbu Endüstri Şehirleri", "Suudi Arabistan", 27.01, 49.65, "Dünya ölçeğinde petrokimya"],
    ["Gauteng / Johannesburg", "Güney Afrika", -26.2, 28.05, "Maden ekipmanları, metalurji"],
    ["Ho Chi Minh / Binh Duong", "Vietnam", 10.95, 106.7, "Elektronik, tekstil, ihracat"],
    ["Bangkok Doğu Ekonomik Koridor (EEC)", "Tayland", 13.15, 101.0, "Otomotiv, EV batarya"],
    ["Katowice–Silezya Sanayi Havzası", "Polonya", 50.26, 19.02, "Ağır sanayi, otomotiv"]
  ].map((r, i) => ({
    id: `ind-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "low",
    source: "Küresel Sanayi ve İmalat Kuşakları Verisi",
    description: `Ana Sektörler: ${r[4]}`,
    url: "https://data.worldbank.org/indicator/NV.IND.MANF.ZS",
    metadata: { sectors: r[4] }
  }));

  /* -----------------------------------------------------------------
     SU SEVİYELERİ — NEHİR & BARAJ İSTASYONLARI (24 küresel referans)
  ----------------------------------------------------------------- */
  const WATER_LEVELS_REF = [
    ["Fırat — Atatürk Barajı", "Şanlıurfa/Adıyaman, Türkiye", 37.48, 38.32, "532 m kot • Normal-Altı", "medium"],
    ["Dicle — Ilısu Barajı", "Mardin/Şırnak, Türkiye", 37.53, 41.85, "Normal Doluluk", "low"],
    ["Kızılırmak — Hirfanlı Barajı", "Kırşehir, Türkiye", 39.27, 33.52, "Mevsimsel İzleme", "medium"],
    ["Meriç Nehri — Edirne İstasyonu", "Edirne, Türkiye", 41.67, 26.55, "Taşkın Takip Hattı", "medium"],
    ["Sakarya Nehri — Adapazarı", "Sakarya, Türkiye", 40.78, 30.4, "Normal", "low"],
    ["Nil — Asvan Yüksek Barajı", "Mısır", 23.97, 32.88, "176 m kot • Kritik Bölgesel Denge", "medium"],
    ["Dicle — Bağdat İstasyonu", "Irak", 33.31, 44.36, "Düşük Akış Uyarısı", "high"],
    ["Fırat — Şattülarap", "Irak", 30.5, 47.8, "Yüksek Tuzluluk / Düşük Debi", "high"],
    ["Tuna Nehri — Budapeşte", "Macaristan", 47.5, 19.04, "Seviye Normal", "low"],
    ["Ren Nehri — Kaub Geçidi", "Almanya", 50.09, 7.76, "Kargo Taşımacılığı Eşiği İzleniyor", "medium"],
    ["Po Nehri — Pontelagoscuro", "İtalya", 44.89, 11.61, "Kuraklık Hassasiyeti", "medium"],
    ["Volga — Volgograd Barajı", "Rusya", 48.83, 44.67, "Normal", "low"],
    ["Yangtze — Üç Boğaz Barajı", "Çin", 30.82, 111.0, "164 m kot • Taşkın Kontrol", "medium"],
    ["Sarı Nehir (Huang He) — Xiaolangdi", "Çin", 34.92, 112.37, "Sediment & Seviye İzleme", "low"],
    ["Mekong — Kratie İstasyonu", "Kamboçya", 12.48, 106.02, "Muson Takibi", "medium"],
    ["Ganj — Farakka Barajı", "Hindistan / Bangladeş", 24.8, 87.93, "Sınır Aşan Su Paylaşımı", "high"],
    ["İndus — Tarbela Barajı", "Pakistan", 34.09, 72.7, "Yüksek Mevsimsel Değişim", "high"],
    ["Colorado — Hoover Barajı / Lake Mead", "Nevada, ABD", 36.02, -114.74, "Düşük Su Seviyesi İzleme", "high"],
    ["Mississippi — Memphis", "Tennessee, ABD", 35.12, -90.07, "Barge Ulaşım Eşiği", "medium"],
    ["Panama — Gatun Gölü", "Panama", 9.2, -79.92, "25.9 m kot • Kanal Geçiş Kısıtı", "high"],
    ["Amazon — Manaus İstasyonu", "Brezilya", -3.14, -60.02, "Aşırı Seviye Dalgalanması", "medium"],
    ["Paraná — Itaipu Barajı", "Brezilya / Paraguay", -25.41, -54.59, "Normal Yüksek", "low"],
    ["Zambezi — Kariba Barajı", "Zambiya / Zimbabve", -16.52, 28.76, "Düşük Hidroelektrik Rezervi", "high"],
    ["Thames — Londra Bariyeri", "İngiltere", 51.5, 0.04, "Gelgit & Taşkın Savunma", "low"]
  ].map((r, i) => ({
    id: `wat-ref-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: r[5],
    source: "Küresel Hidroloji & Baraj İzleme Ağı (Referans)",
    description: `Durum: ${r[4]}`,
    url: "https://waterdata.usgs.gov/nwis",
    metadata: { status: r[4] }
  }));

  /* -----------------------------------------------------------------
     CANLI WEB KAMERALARI (26 açık küresel kamera bağlantısı)
  ----------------------------------------------------------------- */
  const WEBCAMS = [
    ["İstanbul Boğazı / Ortaköy Camii", "İstanbul, Türkiye", 41.05, 29.03, "https://istanbuluseyret.ibb.gov.tr/"],
    ["Taksim Meydanı", "İstanbul, Türkiye", 41.04, 28.99, "https://istanbuluseyret.ibb.gov.tr/"],
    ["Galata Kulesi & Haliç", "İstanbul, Türkiye", 41.03, 28.97, "https://istanbuluseyret.ibb.gov.tr/"],
    ["Çanakkale Boğazı", "Çanakkale, Türkiye", 40.15, 26.4, "https://www.skylinewebcams.com/"],
    ["Panama Kanalı — Miraflores Kilitleri", "Panama", 9.0, -79.59, "https://multimedia.panama-canal.com/index.html"],
    ["Panama Kanalı — Gatun Kilitleri", "Panama", 9.27, -79.92, "https://multimedia.panama-canal.com/index.html"],
    ["Cebelitarık Boğazı", "İspanya / Cebelitarık", 36.14, -5.35, "https://www.earthcam.com/"],
    ["Süveyş / Kızıldeniz Limanı", "Mısır", 29.97, 32.55, "https://www.skylinewebcams.com/"],
    ["Tokyo Shibuya Kavşağı", "Japonya", 35.66, 139.7, "https://www.youtube.com/results?search_query=shibuya+crossing+live+cam"],
    ["New York — Times Square", "ABD", 40.76, -73.99, "https://www.earthcam.com/usa/newyork/timessquare/"],
    ["Londra — Abbey Road & Thames", "İngiltere", 51.53, -0.18, "https://www.earthcam.com/world/england/london/abbeyroad/"],
    ["Paris — Eyfel Kulesi", "Fransa", 48.86, 2.29, "https://www.skylinewebcams.com/en/webcam/france/ile-de-france/paris/tour-eiffel.html"],
    ["Roma — Kolezyum / Piazza Venezia", "İtalya", 41.89, 12.49, "https://www.skylinewebcams.com/en/webcam/italia/lazio/roma/colosseo.html"],
    ["Venedik — Büyük Kanal", "İtalya", 45.44, 12.34, "https://www.skylinewebcams.com/en/webcam/italia/veneto/venezia/canal-grande.html"],
    ["Etna Yanardağı Canlı İzleme", "Sicilya, İtalya", 37.75, 15.0, "https://www.skylinewebcams.com/en/webcam/italia/sicilia/catania/vulcano-etna.html"],
    ["Kilauea Yanardağı (USGS)", "Hawaii, ABD", 19.41, -155.29, "https://www.usgs.gov/observatories/hvo/webcams"],
    ["Amsterdam — Dam Meydanı", "Hollanda", 52.37, 4.89, "https://www.skylinewebcams.com/"],
    ["Dubai Marina / Hürmüz Hattı", "BAE", 25.08, 55.14, "https://www.earthcam.com/"],
    ["Mekke — Mescid-i Haram", "Suudi Arabistan", 21.42, 39.83, "https://www.youtube.com/results?search_query=makkah+live"],
    ["Kudüs — Eski Şehir", "Kudüs", 31.78, 35.23, "https://www.skylinewebcams.com/"],
    ["Singapur — Marina Bay", "Singapur", 1.28, 103.86, "https://www.youtube.com/results?search_query=singapore+marina+bay+live"],
    ["Hong Kong — Victoria Harbour", "Hong Kong", 22.29, 114.17, "https://www.youtube.com/results?search_query=hong+kong+victoria+harbour+live"],
    ["Sydney Opera House & Liman", "Avustralya", -33.86, 151.21, "https://www.youtube.com/results?search_query=sydney+harbour+live+cam"],
    ["Rio de Janeiro — Copacabana", "Brezilya", -22.97, -43.18, "https://www.skylinewebcams.com/"],
    ["Niagara Şelalesi", "ABD / Kanada", 43.08, -79.07, "https://www.earthcam.com/canada/niagarafalls/"],
    ["Reykjavik & İzlanda Volkan Hattı", "İzlanda", 64.15, -21.94, "https://www.youtube.com/results?search_query=iceland+volcano+live+cam"]
  ].map((r, i) => ({
    id: `cam-${i}`,
    title: r[0],
    location: r[1],
    lat: r[2],
    lon: r[3],
    severity: "low",
    source: "Açık Canlı Web Kamerası Dizini",
    description: `Canlı yayın / şehir & boğaz kamerası bağlantısı (${r[1]}).`,
    url: r[4],
    metadata: { streamPortal: r[4] }
  }));

  /* -----------------------------------------------------------------
     CANLI API YEDEK VERİ SETLERİ (Yalnızca API hata/boş dönerse devreye girer)
  ----------------------------------------------------------------- */
  function makeFallbackItems(layerId, sourceLabel, rows) {
    return rows.map((r, i) => ({
      id: `fb-${layerId}-${i}`,
      layer: layerId,
      title: r[0],
      location: r[1],
      lat: r[2],
      lon: r[3],
      severity: r[4] || "medium",
      source: `${sourceLabel} (Yedek Referans)`,
      timestamp: NOW_ISO(),
      description: r[5],
      url: r[6] || null,
      metadata: { fallback: true, mentions: r[7] || 4 }
    }));
  }

  const FALLBACKS = {
    hotspot: () => makeFallbackItems("hotspot", "GDELT", [
      ["Doğu Akdeniz Deniz Gerilimi İzleme", "Doğu Akdeniz", 34.9, 32.8, "high", "Enerji sahaları ve hava sahası faaliyetleri izleniyor.", "https://www.gdeltproject.org/", 9],
      ["Hürmüz Boğazı Gemi Güvenliği", "Basra Körfezi", 26.5, 56.3, "critical", "Ticari tanker geçişlerinde yüksek teyakkuz.", "https://www.gdeltproject.org/", 14],
      ["Kızıldeniz Deniz Koridoru", "Yemen / Kızıldeniz", 14.5, 42.6, "critical", "Deniz ticareti güvenliği ve rota sapmaları.", "https://www.gdeltproject.org/", 16],
      ["Tayvan Boğazı Hava-Deniz Aktivitesi", "Tayvan", 24.4, 119.6, "high", "Bölgesel devriye ve tatbikat yoğunluğu.", "https://www.gdeltproject.org/", 11],
      ["Kore Yarımadası Füze Takibi", "Kore", 38.2, 127.0, "high", "Stratejik caydırıcılık ve tatbikat gelişmeleri.", "https://www.gdeltproject.org/", 8],
      ["Baltık Altyapı Güvenliği", "Baltık Denizi", 57.5, 19.2, "high", "Denizaltı kabloları ve boru hatları izleme altında.", "https://www.gdeltproject.org/", 7],
      ["Güney Çin Denizi Spratly Hattı", "Güney Çin Denizi", 10.5, 114.6, "high", "Münhasır ekonomik bölge ve seyir serbestisi gerilimi.", "https://www.gdeltproject.org/", 10],
      ["Sahel Bölgesi Güvenlik Krizi", "Batı/Orta Afrika", 14.6, 2.1, "high", "Sınır güvenliği ve insani kriz derinleşiyor.", "https://www.gdeltproject.org/", 7]
    ]),
    conflict: () => makeFallbackItems("conflict", "GDELT", [
      ["Doğu Ukrayna Cephe Hattı", "Ukrayna", 48.2, 37.8, "critical", "Yoğun topçu ve İHA faaliyetleri bildiriliyor.", "https://www.gdeltproject.org/", 18],
      ["Gazze / Güney Lübnan Hattı", "Doğu Akdeniz", 31.42, 34.37, "critical", "Yüksek yoğunluklu çatışma ve insani kriz.", "https://www.gdeltproject.org/", 20],
      ["Sudan (Hartum / Darfur)", "Sudan", 15.5, 32.56, "critical", "Devam eden iç çatışma ve yerinden edilme.", "https://www.gdeltproject.org/", 12],
      ["Myanmar Kuzey Eyaletleri", "Myanmar", 22.8, 97.4, "high", "Silahlı gruplar ve ordu arasındaki çatışmalar.", "https://www.gdeltproject.org/", 8],
      ["Kuzeydoğu Kongo (Goma / Kivu)", "DRC", -1.66, 29.22, "high", "M23 ve yerel güçler arasında çatışma hattı.", "https://www.gdeltproject.org/", 9],
      ["Kuzey Suriye Çatışma Hattı", "Suriye", 36.4, 38.0, "high", "Sınır hattında dönemsel güvenlik olayları.", "https://www.gdeltproject.org/", 10],
      ["Yemen Kızıldeniz Kıyısı", "Yemen", 14.8, 42.95, "high", "Hava/deniz güvenliği saldırıları ve karşılıklar.", "https://www.gdeltproject.org/", 11]
    ]),
    military: () => makeFallbackItems("military", "Overpass OSM", [
      ["İncirlik Hava Üssü", "Adana, Türkiye", 37.0, 35.43, "high", "Askeri Hava Üssü | NATO / Türk Hava Kuvvetleri"],
      ["Ramstein Hava Üssü", "Almanya", 49.44, 7.6, "high", "ABD/NATO Avrupa Hava Kuvvetleri Karargâhı"],
      ["Aviano Hava Üssü", "İtalya", 46.03, 12.6, "high", "NATO Güney Hava Üssü"],
      ["Sigonella Deniz Hava Üssü", "Sicilya, İtalya", 37.4, 14.92, "high", "Akdeniz İHA & Deniz Karakol Merkezi"],
      ["Souda Bay Deniz Üssü", "Girit, Yunanistan", 35.49, 24.15, "high", "Doğu Akdeniz Deniz & Hava Üssü"],
      ["Al Udeid Hava Üssü", "Katar", 25.12, 51.31, "high", "CENTCOM İleri Hava Karargâhı"],
      ["Camp Lemonnier", "Cibuti", 11.55, 43.16, "high", "Bab el-Mandeb Stratejik Üssü"],
      ["Diego Garcia", "Hint Okyanusu", -7.31, 72.41, "critical", "Stratejik Bombardıman & Deniz Üssü"],
      ["Andersen Hava Üssü (Guam)", "Guam", 13.58, 144.92, "high", "Batı Pasifik Stratejik Üssü"],
      ["Yokosuka Deniz Üssü", "Japonya", 35.29, 139.67, "high", "ABD 7. Filo Ana Üssü"],
      ["Camp Humphreys", "Güney Kore", 36.96, 127.03, "high", "ABD Kore Kuvvetleri Karargâhı"],
      ["Norfolk Deniz Üssü", "Virginia, ABD", 36.95, -76.3, "critical", "Dünyanın en büyük deniz üssü"],
      ["Pearl Harbor–Hickam", "Hawaii, ABD", 21.35, -157.95, "high", "Pasifik Filo Karargâhı"],
      ["Tartus / Hmeymim", "Suriye", 35.41, 35.95, "high", "Doğu Akdeniz Askeri Üsleri"],
      ["Aksaz Deniz Üssü", "Muğla, Türkiye", 36.83, 28.4, "high", "Türk Deniz Kuvvetleri Güney Görev Grup"],
      ["Gölcük Donanma Üssü", "Kocaeli, Türkiye", 40.72, 29.81, "high", "Türk Donanması Ana Üssü"]
    ]),
    nuclear: () => makeFallbackItems("nuclear", "Overpass OSM", [
      ["Akkuyu Nükleer Güç Santrali", "Mersin, Türkiye", 36.14, 33.54, "critical", "VVER-1200 x 4 (4.800 MWe)"],
      ["Zaporijya NGS", "Ukrayna", 47.51, 34.58, "critical", "Avrupa'nın en büyük NGS'si (5.700 MWe)"],
      ["Gravelines NGS", "Fransa", 51.01, 2.14, "critical", "5.460 MWe | Fransa"],
      ["Flamanville NGS", "Fransa", 49.54, -1.88, "critical", "EPR Reaktör Dahil"],
      ["Palo Verde NGS", "Arizona, ABD", 33.39, -112.86, "critical", "3.937 MWe | ABD'nin en büyüğü"],
      ["Bruce NGS", "Ontario, Kanada", 44.33, -81.6, "critical", "6.550 MWe | CANDU"],
      ["Kashiwazaki-Kariwa NGS", "Japonya", 37.43, 138.6, "critical", "7.965 MWe kurulu güç"],
      ["Kori / Hanul NGS", "Güney Kore", 35.32, 129.29, "critical", "Büyük Asya nükleer kompleksi"],
      ["Taishan NGS", "Çin", 21.92, 112.98, "critical", "EPR x 2 (3.320 MWe)"],
      ["Barakah NGS", "BAE", 23.97, 52.26, "critical", "APR-1400 x 4 (5.600 MWe)"],
      ["Kudankulam NGS", "Hindistan", 8.17, 77.71, "critical", "VVER-1000 Kompleksi"],
      ["Buşehr NGS", "İran", 28.83, 50.89, "critical", "1.000 MWe"],
      ["Olkiluoto NGS", "Finlandiya", 61.24, 21.44, "critical", "EPR Reaktörü dahil"],
      ["Hinkley Point C", "İngiltere", 51.21, -3.13, "critical", "EPR İnşa / Operasyon"]
    ]),
    fuel: () => makeFallbackItems("fuel", "GDELT", [
      ["Beyrut Elektrik & Yakıt Krizi", "Lübnan", 33.89, 35.5, "critical", "Ulusal şebeke ve dizel tedarik darboğazı."],
      ["Havana Enerji & Akaryakıt Kesintisi", "Küba", 23.11, -82.37, "critical", "Rafineri ve ithalat kaynaklı yakıt kısıtları."],
      ["Karakas Dağıtım Sorunları", "Venezuela", 10.48, -66.9, "high", "Rafineri bakım ve yakıt sırası haberleri."],
      ["Abuja / Lagos Yakıt Fiyat Baskısı", "Nijerya", 6.52, 3.38, "high", "Lojistik ve sübvansiyon sonrası yakıt erişimi."],
      ["Karaçi Doğalgaz & Güç Kıtlığı", "Pakistan", 24.86, 67.0, "high", "LNG ithalatı ve şebeke arz açığı."],
      ["Kharkiv Enerji Altyapısı Hasarı", "Ukrayna", 49.99, 36.23, "critical", "Elektrik/ısıtma altyapısı kesinti takibi."],
      ["Cape Town / Gauteng Elektrik Kısıtları", "Güney Afrika", -26.2, 28.05, "medium", "Şebeke yük dengeleme (load shedding)."],
      ["Aden / Sana Akaryakıt Krizi", "Yemen", 15.37, 44.19, "high", "Liman kısıtları kaynaklı yakıt sıkıntısı."]
    ]),
    military_activity: () => makeFallbackItems("military_activity", "GDELT", [
      ["NATO Baltık / Polonya Tatbikat Hattı", "Polonya / Baltık", 54.4, 20.5, "high", "Çok uluslu hava savunma ve zırhlı birlik tatbikatları."],
      ["Doğu Akdeniz Deniz Tatbikatı", "Doğu Akdeniz", 35.6, 30.8, "high", "Fırkateyn ve deniz karakol uçakları devriyesi."],
      ["Güney Çin Denizi Ortak Seyrüsefer", "Asya-Pasifik", 14.5, 115.5, "high", "Çok uluslu uçak gemisi görev grubu faaliyetleri."],
      ["Kore Yarımadası Hava Tatbikatı", "Güney Kore", 36.8, 126.9, "high", "Birleşik hava ve füze savunma tatbikatı."],
      ["Hürmüz / Umman Körfezi Deniz Devriyesi", "Umman Körfezi", 24.8, 58.2, "high", "Koalisyon ve bölgesel deniz kuvvetleri hareketliliği."],
      ["Kuzey Norveç Arktik Tatbikatı", "Norveç", 69.0, 18.5, "medium", "Soğuk iklim ortak NATO konuşlanması."],
      ["Tayvan Çevresi Hava Devriyeleri", "Tayvan", 23.2, 120.2, "high", "ADIZ ihlalleri ve önleme sortileri."],
      ["Romanya / Köstence Karadeniz Üssü", "Romanya", 44.36, 28.49, "high", "Mihail Kogălniceanu ileri konuşlanma."]
    ]),
    aviation_emergency: () => makeFallbackItems("aviation_emergency", "GDELT", [
      ["Londra Heathrow (Diversion İzleme)", "İngiltere", 51.47, -0.45, "high", "Avrupa acil iniş ve yüksek yoğunluklu yaklaşma merkezi."],
      ["İstanbul Havalimanı (TMA İzleme)", "Türkiye", 41.28, 28.75, "medium", "Kıtalararası ana aktarma ve acil durum destek meydanı."],
      ["Frankfurt Havalimanı", "Almanya", 50.03, 8.56, "medium", "Squawk 7700 / teknik dönüş izleme noktası."],
      ["New York JFK / Newark", "ABD", 40.64, -73.78, "high", "Kuzey Atlantik hava koridoru acil diversion noktası."],
      ["Dubai International (DXB)", "BAE", 25.25, 55.36, "medium", "Orta Doğu–Asya ana yaklaşma hattı."],
      ["Tokyo Haneda / Narita", "Japonya", 35.55, 139.78, "medium", "Pasifik acil dönüş izleme noktası."]
    ]),
    protest: () => makeFallbackItems("protest", "GDELT", [
      ["Paris Cumhuriyet Meydanı", "Fransa", 48.87, 2.36, "medium", "Ekonomi ve çalışma koşulları temalı gösteriler."],
      ["Brüksel AB Kurumları Bölgesi", "Belçika", 50.84, 4.38, "medium", "Tarım ve politika protestoları."],
      ["Atina Syntagma Meydanı", "Yunanistan", 37.98, 23.73, "medium", "Kamu hizmetleri ve grev yürüyüşleri."],
      ["Buenos Aires Kongre Meydanı", "Arjantin", -34.61, -58.39, "high", "Ekonomik reform karşıtı kitlesel gösteriler."],
      ["Nairobi Şehir Merkezi", "Kenya", -1.29, 36.82, "high", "Vergi ve yaşam maliyeti protestoları."],
      ["Tiflis Rustaveli Bulvarı", "Gürcistan", 41.7, 44.8, "high", "Siyasi ve anayasal tartışma temalı mitingler."],
      ["Belgrad Şehir Merkezi", "Sırbistan", 44.81, 20.46, "medium", "Sivil ve öğrenci gösterileri."]
    ]),
    ucdp: () => makeFallbackItems("ucdp", "UCDP / GDELT", [
      ["Donbas / Donetsk (UCDP Yoğunluk)", "Ukrayna", 48.02, 37.8, "critical", "Yüksek yoğunluklu devletlerarası silahlı çatışma kaydı."],
      ["Gazze Şeridi", "Filistin / İsrail", 31.45, 34.4, "critical", "Yüksek can kayıplı silahlı çatışma."],
      ["Hartum / El-Faşir", "Sudan", 13.63, 25.35, "critical", "Hızlı Destek Kuvvetleri – Ordu çatışma hattı."],
      ["Kuzey Kivu (DRC)", "Kongo DC", -1.2, 29.1, "high", "Devlet dışı silahlı aktörler ve yerel çatışmalar."],
      ["Orta Sahel (Tillabéri / Burkina)", "Mali / Burkina / Nijer", 14.3, -0.5, "high", "Sınır aşan militan saldırıları."],
      ["Arakan & Shan Eyaletleri", "Myanmar", 20.8, 93.2, "high", "İç savaş cepheleri ve hava operasyonları."],
      ["Kuzeydoğu Nijerya (Borno)", "Nijerya", 11.83, 13.15, "high", "Bölgesel isyan ve güvenlik operasyonları."],
      ["Mogadişu / Güney Somali", "Somali", 2.05, 45.32, "high", "Asimetrik saldırılar ve askeri müdahaleler."],
      ["Cauca / Norte de Santander", "Kolombiya", 7.89, -72.5, "medium", "Silahlı gruplar arası bölgesel gerilim."],
      ["Haiti (Port-au-Prince)", "Haiti", 18.59, -72.3, "high", "Şehir içi silahlı çete çatışmaları."]
    ]),
    climate_anomalies: () => makeFallbackItems("climate_anomalies", "NASA EONET", [
      ["Akdeniz Deniz Suyu Sıcaklık Anomalisi", "Doğu Akdeniz", 36.2, 24.5, "high", "Mevsim normallerinin +2.5°C üzerinde yüzey suyu sıcaklığı."],
      ["Amazon Kuraklık Kuşağı", "Brezilya", -4.5, -62.0, "high", "Tarihi düşük nehir seviyeleri ve yağış açığı."],
      ["Güney Avrupa Aşırı Sıcaklık Riski", "İspanya / İtalya", 39.5, -2.5, "medium", "Uzun süreli yüksek basınç ve kuraklık baskısı."],
      ["Kuzey Afrika / Mağrip Kuraklığı", "Fas / Cezayir", 32.5, -4.5, "high", "Tarım ve baraj rezervlerinde kritik azalma."],
      ["Arktik Deniz Buzu Erime Anomalisi", "Barents / Kara Denizi", 77.5, 65.0, "medium", "Mevsim ortalamasının altında buz örtüsü."],
      ["Avustralya İç Kesim Sıcak Dalgası", "Avustralya", -26.5, 133.5, "medium", "Yüksek sıcaklık ve yangın riski endeksi."],
      ["Kuzey Hindistan Nemli Sıcaklık Anomalisi", "Hindistan", 27.2, 78.5, "high", "Ekstrem ıslak termometre sıcaklık stresi."]
    ]),
    weather_alerts: () => makeFallbackItems("weather_alerts", "NASA EONET", [
      ["Batı Pasifik Tropikal Fırtına Kuşağı", "Filipin Denizi", 18.5, 131.5, "high", "Şiddetli tropikal fırtına ve tayfun izleme hattı."],
      ["Körfez / Karayipler Kasırga Koridoru", "Atlantik / Karayipler", 22.0, -72.0, "high", "Fırtına oluşumu ve yüksek dalga uyarısı."],
      ["Güney Asya Muson Taşkın Bölgesi", "Bangladeş / Assam", 24.5, 90.5, "high", "Yoğun yağış ve nehir taşkın riski."],
      ["Orta Avrupa Şiddetli Yağış Hattı", "Avusturya / Çekya / Polonya", 49.5, 15.5, "medium", "Nehir havzalarında sağanak ve sel takibi."],
      ["ABD Orta Batı Fırtına Koridoru", "Oklahoma / Kansas", 36.8, -97.5, "medium", "Süper hücre ve şiddetli rüzgar riski."],
      ["Karadeniz Kıyı Sağanak Uyarısı", "Doğu Karadeniz", 41.1, 40.2, "medium", "Yamaç yağışı ve heyelan izleme."]
    ]),
    internet_outage: () => makeFallbackItems("internet_outage", "GDELT", [
      ["Kızıldeniz Denizaltı Kablo Onarım Hattı", "Yemen / Cibuti", 13.8, 42.9, "high", "Hasarlı denizaltı fiber hatları nedeniyle gecikme/rota değişimi."],
      ["Sudan Ulusal Telekom Kesintisi", "Sudan", 15.5, 32.5, "critical", "Çatışma kaynaklı geniş çaplı mobil ve sabit internet kesintisi."],
      ["Myanmar Bölgesel İnternet Kısıtları", "Myanmar", 19.76, 96.08, "high", "Bölgesel VPN ve bağlantı engellemeleri."],
      ["İran Dönemsel Bant Genişliği Kısıtları", "İran", 35.69, 51.39, "high", "Uluslararası trafik filtreleme ve kesinti raporları."],
      ["Havana Telekom Şebeke Dalgalanması", "Küba", 23.11, -82.37, "medium", "Elektrik kesintileriyle eşzamanlı bağlantı kaybı."],
      ["Batı Afrika Fiber Kesinti Gözlemi", "Fildişi / Gana / Nijerya", 5.2, -1.5, "medium", "Denizaltı kablo yedekliliği ve BGP izleme."],
      ["Ukrayna Doğu Bölgesi Enerji-Telekom", "Ukrayna", 49.2, 36.8, "high", "Elektrik saldırılarına bağlı bölgesel erişim kaybı."]
    ]),
    cyber: () => makeFallbackItems("cyber", "GDELT", [
      ["Doğu Avrupa Kritik Altyapı Siber Hedef", "Polonya / Baltık", 52.23, 21.01, "high", "Devlet destekli DDoS ve oltalama kampanyası raporları."],
      ["ABD Sağlık & Finans Fidye Yazılımı", "ABD", 39.1, -77.1, "high", "Ransomware ve veri sızıntısı vakaları."],
      ["Avrupa Liman & Lojistik Siber İzleme", "Hollanda / Belçika", 51.9, 4.48, "high", "Tedarik zinciri yazılım güvenliği uyarıları."],
      ["Doğu Asya Yarı İletken Casusluk", "Tayvan / Güney Kore", 25.03, 121.56, "high", "Sıfır gün açığı ve IP hırsızlığı girişimleri."],
      ["Orta Doğu Telekom & Enerji Siber", "BAE / Suudi Arabistan", 24.71, 46.68, "high", "Kritik enerji sistemlerine yönelik APT takibi."],
      ["İngiltere Kamu Kurumları DDoS", "İngiltere", 51.5, -0.13, "medium", "Hizmet aksatıcı ağ saldırıları izleme."]
    ]),
    natural: () => makeFallbackItems("natural", "USGS / NASA EONET", [
      ["Etna Yanardağı (Aktif)", "Sicilya, İtalya", 37.75, 15.0, "high", "Periyodik kül ve lav aktivitesi."],
      ["Sakurajima Yanardağı", "Japonya", 31.58, 130.66, "high", "Sık kül püskürtme ve sismik uyarı."],
      ["Popocatépetl Yanardağı", "Meksika", 19.02, -98.62, "high", "Bölgesel havacılık kül uyarısı."],
      ["Kilauea Yanardağı", "Hawaii, ABD", 19.41, -155.29, "medium", "Aktif krater izleme."],
      ["Kuzey Anadolu Fayı İzleme (Marmara)", "Türkiye", 40.78, 29.2, "medium", "Tarihsel sismik boşluk izleme noktası."],
      ["Japonya Çukuru Sismik Hattı", "Pasifik / Japonya", 37.8, 143.2, "high", "Yüksek sismik aktivite bölgesi."],
      ["Ring of Fire — Endonezya (Merapi)", "Endonezya", -7.54, 110.45, "high", "Aktif volkanik bölge."]
    ]),
    wildfires: () => makeFallbackItems("wildfires", "NASA EONET", [
      ["Kaliforniya Orman Yangını Hattı", "ABD", 36.8, -119.5, "high", "Kuru rüzgar ve yüksek sıcaklık kaynaklı aktif risk."],
      ["Akdeniz Kıyı Yangın Kuşağı", "Yunanistan / Türkiye", 37.8, 25.5, "high", "Mevsimsel orman yangını takibi."],
      ["Amazon Güney Yangın Sınırı", "Brezilya", -9.5, -56.2, "high", "Uydu termal anomali yoğunluğu."],
      ["Kanada Kuzey Ormanları (Boreal)", "Kanada", 55.2, -112.5, "high", "Geniş alan duman ve yangın izleme."],
      ["Avustralya Yeni Güney Galler", "Avustralya", -33.2, 150.1, "medium", "Çalı ve orman yangını izleme."]
    ]),
    instability: () => makeFallbackItems("instability", "GDELT", [
      ["Sudan Siyasi & İnsani Kriz", "Sudan", 15.5, 32.5, "critical", "Merkezi otorite parçalanması ve acil kriz."],
      ["Haiti Hükümet & Güvenlik Krizi", "Haiti", 18.59, -72.3, "critical", "Geçici yönetim ve asayiş çöküşü riski."],
      ["Myanmar Askeri Yönetim & İç Savaş", "Myanmar", 19.76, 96.08, "critical", "Ülke genelinde yönetim kaybı ve çatışmalar."],
      ["Nijer / Mali / Burkina Darbe Kuşağı", "Sahel", 13.51, 2.12, "high", "Bölgesel ittifak kırılması ve güvenlik açığı."],
      ["Lübnan Ekonomik & Kurumsal Kriz", "Lübnan", 33.89, 35.5, "high", "Uzun süreli siyasi boşluk ve finansal stres."],
      ["Venezuela Seçim & Siyasi Gerilim", "Venezuela", 10.48, -66.9, "high", "Yaptırım ve diplomatik izolasyon."],
      ["Gürcistan Siyasi Kutuplaşma", "Gürcistan", 41.7, 44.8, "medium", "AB üyelik süreci ve sokak hareketleri."],
      ["Bangladeş Geçiş Süreci İzleme", "Bangladeş", 23.81, 90.41, "high", "Siyasi yeniden yapılanma ve asayiş takibi."]
    ]),
    outbreaks: () => makeFallbackItems("outbreaks", "Disease.sh", [
      ["Türkiye — Salgın İzleme", "Türkiye (Asya/Avrupa)", 39.0, 35.0, "medium", "Disease.sh yedek referans verisi."],
      ["ABD — Salgın İzleme", "ABD (Kuzey Amerika)", 38.0, -97.0, "high", "Disease.sh yedek referans verisi."],
      ["Almanya — Salgın İzleme", "Almanya (Avrupa)", 51.0, 9.0, "medium", "Disease.sh yedek referans verisi."],
      ["Brezilya — Salgın İzleme", "Brezilya (Güney Amerika)", -10.0, -55.0, "high", "Disease.sh yedek referans verisi."],
      ["Hindistan — Salgın İzleme", "Hindistan (Asya)", 20.0, 77.0, "high", "Disease.sh yedek referans verisi."],
      ["Japonya — Salgın İzleme", "Japonya (Asya)", 36.0, 138.0, "medium", "Disease.sh yedek referans verisi."],
      ["İngiltere — Salgın İzleme", "İngiltere (Avrupa)", 54.0, -2.0, "medium", "Disease.sh yedek referans verisi."],
      ["Güney Afrika — Salgın İzleme", "Güney Afrika (Afrika)", -29.0, 24.0, "medium", "Disease.sh yedek referans verisi."]
    ]),
    flights: () => [
      ["THY195 (Türkiye)", "Avrupa Koridoru", 48.2, 11.5, 295],
      ["THY1 (Türkiye)", "Atlantik Koridoru", 49.4, -28.0, 285],
      ["THY64 (Türkiye)", "Asya Koridoru", 28.5, 62.4, 115],
      ["THY772 (Türkiye)", "Orta Doğu Koridoru", 31.2, 42.8, 132],
      ["LH400 (Almanya)", "Kuzey Atlantik", 50.8, -36.5, 272],
      ["BA117 (İngiltere)", "Kuzey Atlantik", 51.1, -18.2, 268],
      ["AF256 (Fransa)", "Avrasya Koridoru", 38.4, 48.6, 108],
      ["UAE201 (BAE)", "Körfez–Avrupa", 33.6, 38.2, 315],
      ["QTR701 (Katar)", "Körfez–ABD", 44.1, 14.5, 305],
      ["DAL106 (ABD)", "ABD–Avrupa", 43.2, -52.0, 68],
      ["UAL837 (ABD)", "Pasifik Koridoru", 41.5, -162.0, 265],
      ["AAL60 (ABD)", "Trans-Pasifik", 36.2, 158.4, 248],
      ["SIA24 (Singapur)", "Güneydoğu Asya", 18.4, 88.2, 300],
      ["ANA212 (Japonya)", "Asya–Avrupa", 56.2, 74.5, 280],
      ["KAL902 (Güney Kore)", "Doğu Asya", 35.8, 121.0, 120],
      ["CPA251 (Hong Kong)", "Hint Okyanusu", 22.8, 66.5, 290],
      ["QFA1 (Avustralya)", "Avustralya–Avrupa", -6.5, 102.0, 312],
      ["LAN801 (Şili)", "Güney Amerika", -24.5, -58.2, 28],
      ["AVA010 (Kolombiya)", "LATAM–Avrupa", 16.4, -48.5, 58],
      ["SAA203 (Güney Afrika)", "Afrika Koridoru", -8.2, 22.4, 345],
      ["ETH500 (Etiyopya)", "Doğu Afrika–Avrupa", 24.5, 32.8, 330],
      ["KLM871 (Hollanda)", "Avrupa–Hindistan", 41.8, 29.4, 128],
      ["PGT101 (Türkiye)", "Türkiye–İç Hat", 39.2, 32.4, 118],
      ["CCA981 (Çin)", "Kuzey Çin–ABD", 54.0, 146.0, 48]
    ].map((f, i) => ({
      id: `fb-flight-${i}`,
      layer: "flights",
      title: f[0],
      location: f[1],
      lat: f[2],
      lon: f[3],
      heading: f[4],
      severity: "medium",
      magnitude: "36.000 ft",
      source: "OpenSky Network (Yedek Referans Koridoru)",
      timestamp: NOW_ISO(),
      description: `Tahmini İrtifa: 36.000 ft | İstikamet: ${f[4]}° | Ana uçuş koridoru yedek gösterimi (OpenSky oran limiti nedeniyle).`,
      url: "https://opensky-network.org/",
      metadata: { fallback: true, heading: f[4], altitudeFt: 36000 }
    }))
  };

  /* -----------------------------------------------------------------
     YÖRÜNGE HESAPLAYICI (Gerçekçi Sinüs Yörünge İzi + Canlı Konum)
  ----------------------------------------------------------------- */
  function computeSatelliteTrack(sat, dateMs, halfSteps = 45, stepMin = 1.8) {
    const earthRotDegPerMin = 360 / 1436.068;
    const minSinceEpoch = dateMs / 60000;
    const meanMotionDegPerMin = 360 / sat.periodMin;
    const incRad = (sat.inc * Math.PI) / 180;

    const getPos = (tMin) => {
      const u = ((sat.phaseDeg + tMin * meanMotionDegPerMin) * Math.PI) / 180;
      const lat = (Math.asin(Math.sin(incRad) * Math.sin(u)) * 180) / Math.PI;
      const rawLon = (Math.atan2(Math.cos(incRad) * Math.sin(u), Math.cos(u)) * 180) / Math.PI;
      let lon = sat.lon0 + rawLon - tMin * earthRotDegPerMin;
      lon = ((((lon + 180) % 360) + 360) % 360) - 180;
      return [lat, lon];
    };

    const current = getPos(minSinceEpoch);
    const segments = [];
    let seg = [];
    let prevLon = null;
    for (let s = -halfSteps; s <= halfSteps; s++) {
      const p = getPos(minSinceEpoch + s * stepMin);
      if (prevLon !== null && Math.abs(p[1] - prevLon) > 150) {
        if (seg.length > 1) segments.push(seg);
        seg = [];
      }
      seg.push(p);
      prevLon = p[1];
    }
    if (seg.length > 1) segments.push(seg);

    return { lat: current[0], lon: current[1], segments };
  }

  /* -----------------------------------------------------------------
     SOLAR TERMİNATÖR (GÜNDÜZ / GECE GÖLGE POLİGONU)
  ----------------------------------------------------------------- */
  function computeSolarTerminator(date = new Date()) {
    const rad = Math.PI / 180;
    const deg = 180 / Math.PI;
    // Julian day
    const jd = date.getTime() / 86400000 + 2440587.5;
    const n = jd - 2451545.0;
    const L = (280.46 + 0.9856474 * n) % 360;
    const g = ((357.528 + 0.9856003 * n) % 360) * rad;
    const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
    const epsilon = (23.439 - 0.0000004 * n) * rad;
    const decl = Math.asin(Math.sin(epsilon) * Math.sin(lambda));

    // Subsolar longitude from UTC + equation of time approximation
    const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const eotMin = 9.87 * Math.sin(2 * (L * rad)) - 7.53 * Math.cos(L * rad) - 1.5 * Math.sin(L * rad);
    let subSolarLon = (12 - utcHours - eotMin / 60) * 15;
    subSolarLon = ((((subSolarLon + 180) % 360) + 360) % 360) - 180;
    const subSolarLat = decl * deg;

    // Terminator curve points
    const tanDecl = Math.tan(decl);
    const curve = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      const ha = (lon - subSolarLon) * rad;
      let lat;
      if (Math.abs(tanDecl) < 1e-6) {
        lat = Math.cos(ha) >= 0 ? 90 : -90;
      } else {
        lat = Math.atan(-Math.cos(ha) / tanDecl) * deg;
      }
      curve.push([lat, lon]);
    }

    // Close polygon around the night pole
    const nightPoleLat = subSolarLat >= 0 ? -90 : 90;
    const poly = [[nightPoleLat, -180], ...curve, [nightPoleLat, 180]];

    const antiSolarLat = -subSolarLat;
    let antiSolarLon = subSolarLon + 180;
    antiSolarLon = ((((antiSolarLon + 180) % 360) + 360) % 360) - 180;

    return { poly, curve, subSolarLat, subSolarLon, antiSolarLat, antiSolarLon };
  }

  /* -----------------------------------------------------------------
     GEMİ TRAFİĞİ SİMÜLASYONU (Ticaret rotaları üzerinde gerçekçi hareket)
  ----------------------------------------------------------------- */
  function buildShipFleet() {
    const vesselPrefixes = ["MSC", "MAERSK", "COSCO", "EVER", "CMA CGM", "HAPAG", "ONE", "ZIM", "TORM", "FRONT", "STENA", "MOL"];
    const types = [
      { kind: "Konteyner Gemisi", speedMin: 15, speedMax: 22, color: "#38bdf8" },
      { kind: "Ham Petrol Tankeri", speedMin: 11, speedMax: 15, color: "#f59e0b" },
      { kind: "LNG Tankeri", speedMin: 14, speedMax: 19, color: "#2dd4bf" },
      { kind: "Dökme Yük Gemisi", speedMin: 11, speedMax: 14, color: "#94a3b8" }
    ];
    const ships = [];
    let idx = 0;

    TRADE_ROUTES.forEach((route) => {
      const count = route.ships || 8;
      // Unwrap antimeridian so Pacific vessels glide cleanly across ±180°
      const pts = [[route.coords[0][0], route.coords[0][1]]];
      for (let i = 1; i < route.coords.length; i++) {
        let lon = route.coords[i][1];
        const prevLon = pts[i - 1][1];
        while (lon - prevLon > 180) lon -= 360;
        while (lon - prevLon < -180) lon += 360;
        pts.push([route.coords[i][0], lon]);
      }
      const segLens = [];
      let totalLen = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segLens.push(d);
        totalLen += d;
      }
      for (let k = 0; k < count; k++) {
        idx++;
        const frac = (k + (idx % 3) * 0.17) / count;
        const dir = k % 2 === 0 ? 1 : -1;
        const t = route.name.includes("Enerji") || route.name.includes("LNG") ? types[1 + (idx % 2)] : types[idx % types.length];
        const prefix = vesselPrefixes[idx % vesselPrefixes.length];
        const speedKn = t.speedMin + ((idx * 17) % 10) / 10 * (t.speedMax - t.speedMin);
        ships.push({
          id: `ship-${idx}`,
          mmsi: String(210000000 + idx * 13751),
          name: `${prefix} ${String.fromCharCode(65 + (idx % 26))}${idx * 7 + 12}`,
          kind: t.kind,
          color: t.color,
          routeName: route.name,
          coords: pts,
          segLens,
          totalLen,
          progress: frac % 1,
          dir,
          speedKn: Number(speedKn.toFixed(1)),
          ratePerSec: (0.00045 + (speedKn / 22) * 0.00055) * (18 / Math.max(8, totalLen))
        });
      }
    });
    return ships;
  }

  function interpolateAlongRoute(ship) {
    let target = Math.max(0, Math.min(1, ship.progress)) * ship.totalLen;
    const pts = ship.coords;
    let acc = 0;
    for (let i = 0; i < ship.segLens.length; i++) {
      const len = ship.segLens[i];
      if (acc + len >= target || i === ship.segLens.length - 1) {
        const localT = len > 0 ? (target - acc) / len : 0;
        const a = pts[i];
        const b = pts[i + 1];
        const lat = a[0] + (b[0] - a[0]) * localT;
        let lon = a[1] + (b[1] - a[1]) * localT;
        lon = ((((lon + 180) % 360) + 360) % 360) - 180;
        const dy = ship.dir > 0 ? b[0] - a[0] : a[0] - b[0];
        const dx = ship.dir > 0 ? b[1] - a[1] : a[1] - b[1];
        const heading = ((Math.atan2(dx, dy) * 180) / Math.PI + 360) % 360;
        return { lat, lon, heading: Math.round(heading) };
      }
      acc += len;
    }
    return { lat: pts[0][0], lon: pts[0][1], heading: 0 };
  }

  return {
    SUBMARINE_CABLES,
    PIPELINES,
    TRADE_ROUTES,
    DISPLACEMENT_FLOWS,
    SATELLITES,
    GAMMA_IRRADIATION,
    RADIATION_STATIONS,
    SPACEPORTS,
    STORAGE_FACILITIES,
    AI_DATACENTERS,
    CHOKEPOINTS,
    ECONOMIC_CENTERS,
    CRITICAL_MINERALS,
    GPS_JAMMING,
    SANCTIONS,
    INDUSTRIAL_ACTIVITY,
    WATER_LEVELS_REF,
    WEBCAMS,
    FALLBACKS,
    computeSatelliteTrack,
    computeSolarTerminator,
    buildShipFleet,
    interpolateAlongRoute
  };
})();
