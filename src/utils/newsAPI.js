// Konfigurasi API Berita
const NEWS_API_CONFIG = {
  provider: 'newsapi',
  apiKeys: {
    newsapi: '6b61a0af983343fc9d646f029c9cf902', // Ganti dengan API key Anda
    gnews: 'YOUR_GNEWS_KEY_HERE',
    mediastack: 'YOUR_MEDIASTACK_KEY_HERE'
  }
};

// Cache untuk mengurangi API calls
const newsCache = {
  data: null,
  timestamp: null,
  expiry: 30 * 60 * 1000 // 30 menit
};

// Keyword pencarian khusus Surabaya ekonomi
const SURABAYA_KEYWORDS = [
  'Surabaya ekonomi',
  'UMK Surabaya',
  'biaya hidup Surabaya',
  'investasi Surabaya',
  'industri Surabaya',
  'properti Surabaya',
  'Surabaya bisnis',
  'Surabaya finansial',
  'gaji Surabaya',
  'Surabaya kerja'
];

// Fallback data jika API tidak tersedia
const FALLBACK_NEWS = [
  {
    id: 1,
    title: "UMK Surabaya 2024 Naik 3.5%, Bagaimana Dampaknya untuk Pekerja?",
    category: "gaji",
    date: new Date().toISOString(),
    readTime: "5 min read",
    excerpt: "Upah Minimum Kota (UMK) Surabaya tahun 2024 resmi ditetapkan mengalami kenaikan sebesar 3.5%. Analisis dampak terhadap daya beli dan biaya hidup.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    premium: false,
    source: "SIWALI Analytics",
    content: `
      <p>Pemerintah Kota Surabaya resmi menetapkan kenaikan Upah Minimum Kota (UMK) sebesar 3.5% untuk tahun 2024. Kenaikan ini berdasarkan pertimbangan inflasi dan kebutuhan hidup minimum di Surabaya.</p>
      
      <h2>Detail Kenaikan UMK 2024</h2>
      <p>UMK Surabaya 2024 ditetapkan sebesar Rp 4,420,000 per bulan, naik dari Rp 4,270,000 di tahun 2023. Kenaikan ini dianggap cukup moderat mengingat inflasi Surabaya mencapai 8.2% pada tahun 2023.</p>
      
      <h2>Dampak terhadap Pekerja</h2>
      <p>Berdasarkan data SIWALI, kenaikan ini diperkirakan akan meningkatkan daya beli pekerja sebesar 15% namun tetap perlu disertai dengan pengelolaan keuangan yang bijak.</p>
      
      <h2>Rekomendasi</h2>
      <ul>
        <li>Gunakan kalkulator SIWALI untuk mengevaluasi kecukupan gaji</li>
        <li>Pertimbangkan investasi untuk melawan inflasi</li>
        <li>Buat anggaran bulanan yang realistis</li>
      </ul>
    `
  },
  {
    id: 2,
    title: "Proyek Kereta Cepat Surabaya-Mojokerto: Peluang dan Tantangan Ekonomi",
    category: "infrastruktur",
    date: new Date(Date.now() - 86400000).toISOString(),
    readTime: "7 min read",
    excerpt: "Proyek kereta cepat yang menghubungkan Surabaya dengan Mojokerto diprediksi akan membuka 50.000 lapangan kerja baru dan mendorong pertumbuhan ekonomi regional.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    premium: true,
    source: "Surabaya Economic Review",
    content: `
      <p>Proyek kereta cepat Surabaya-Mojokerto yang akan dimulai tahun 2024 diprediksi akan mengubah lanskap ekonomi di Jawa Timur.</p>
      
      <h2>Dampak Ekonomi</h2>
      <p>Proyek senilai Rp 45 triliun ini diperkirakan akan:</p>
      <ul>
        <li>Menciptakan 50.000 lapangan kerja baru</li>
        <li>Meningkatkan PDRB Jawa Timur sebesar 2.5%</li>
        <li>Memperpendek waktu tempuh Surabaya-Mojokerto dari 2 jam menjadi 45 menit</li>
      </ul>
      
      <h2>Peluang Investasi</h2>
      <p>Daerah sekitar stasiun diperkirakan akan mengalami kenaikan harga properti hingga 30% dalam 3 tahun ke depan.</p>
    `
  },
  {
    id: 3,
    title: "Riset: Biaya Hidup di Surabaya Naik 8% di Akhir 2023",
    category: "biaya-hidup",
    date: new Date(Date.now() - 172800000).toISOString(),
    readTime: "4 min read",
    excerpt: "Penelitian terbaru menunjukkan kenaikan signifikan biaya hidup di Surabaya, terutama untuk sektor perumahan dan transportasi.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    premium: false,
    source: "BPS Surabaya",
    content: `
      <p>Badan Pusat Statistik (BPS) Surabaya melaporkan kenaikan biaya hidup sebesar 8% pada akhir tahun 2023.</p>
      
      <h2>Sektor dengan Kenaikan Tertinggi</h2>
      <ul>
        <li>Perumahan: +12%</li>
        <li>Transportasi: +10%</li>
        <li>Makanan: +7%</li>
        <li>Pendidikan: +6%</li>
      </ul>
      
      <h2>Rekomendasi Pengelolaan Keuangan</h2>
      <p>Dengan kenaikan biaya hidup, penting untuk:</p>
      <ol>
        <li>Mengevaluasi pengeluaran bulanan</li>
        <li>Mencari alternatif transportasi yang lebih efisien</li>
        <li>Mempertimbangkan co-living untuk mengurangi biaya perumahan</li>
      </ol>
    `
  },
  {
    id: 4,
    title: "Startup Fintech Surabaya Raup Pendanaan Rp 200 Miliar di 2023",
    category: "teknologi",
    date: new Date(Date.now() - 259200000).toISOString(),
    readTime: "6 min read",
    excerpt: "Ekosistem startup fintech di Surabaya menunjukkan pertumbuhan pesat dengan total pendanaan mencapai Rp 200 miliar sepanjang tahun 2023.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    premium: false,
    source: "Tech Surabaya",
    content: `
      <p>Startup fintech di Surabaya berhasil mengumpulkan total pendanaan Rp 200 miliar pada tahun 2023.</p>
      
      <h2>Startup dengan Pendanaan Terbesar</h2>
      <ul>
        <li>PaySurabaya: Rp 75 miliar</li>
        <li>FinTech East Java: Rp 50 miliar</li>
        <li>Digital BPR Surabaya: Rp 40 miliar</li>
        <li>MicroLoan ID: Rp 35 miliar</li>
      </ul>
      
      <h2>Tren 2024</h2>
      <p>Investor memperkirakan pertumbuhan akan terus berlanjut dengan fokus pada:</p>
      <ul>
        <li>Embedded finance</li>
        <li>Digital lending untuk UMKM</li>
        <li>Wealth tech untuk middle class</li>
      </ul>
    `
  },
  {
    id: 5,
    title: "Analisis: Tren Investasi Properti di Surabaya Timur 2024",
    category: "properti",
    date: new Date(Date.now() - 345600000).toISOString(),
    readTime: "8 min read",
    excerpt: "Wilayah Surabaya Timur menjadi primadona baru investasi properti dengan potensi capital gain mencapai 15% per tahun berdasarkan data historis.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    premium: true,
    source: "Property Watch Surabaya",
    content: `
      <p>Surabaya Timur menjadi wilayah dengan pertumbuhan harga properti tertinggi di Surabaya dengan rata-rata 15% per tahun.</p>
      
      <h2>Lokasi Hotspot</h2>
      <ul>
        <li>Rungkut: +18% (proyek infrastruktur baru)</li>
        <li>Wonokromo: +15% (revitalisasi kawasan)</li>
        <li>Gubeng: +12% (dekat kampus dan CBD)</li>
      </ul>
      
      <h2>Strategi Investasi</h2>
      <p>Untuk investor pemula:</p>
      <ol>
        <li>Mulai dengan properti harga Rp 500-800 juta</li>
        <li>Fokus pada lokasi dekat kampus atau perkantoran</li>
        <li>Pertimbangkan sistem kontrak panjang untuk cash flow stabil</li>
      </ol>
    `
  }
];

// Fungsi untuk fetch berita dari API
export async function fetchSurabayaEconomicNews() {
  try {
    // Cek cache dulu
    if (newsCache.data && newsCache.timestamp && 
        (Date.now() - newsCache.timestamp < newsCache.expiry)) {
      return newsCache.data;
    }

    // Untuk sekarang, gunakan fallback data
    // Uncomment kode di bawah jika ingin menggunakan API sebenarnya
    
    
    let newsData = null;
    
    switch (NEWS_API_CONFIG.provider) {
      case 'newsapi':
        newsData = await fetchNewsFromNewsAPI();
        break;
      case 'gnews':
        newsData = await fetchNewsFromGNews();
        break;
      case 'mediastack':
        newsData = await fetchNewsFromMediaStack();
        break;
      default:
        throw new Error('Provider berita tidak dikonfigurasi');
    }
    
    // Simpan ke cache
    newsCache.data = newsData;
    newsCache.timestamp = Date.now();
    
    return newsData;
    
    
    // Return fallback data untuk sementara
    newsCache.data = FALLBACK_NEWS;
    newsCache.timestamp = Date.now();
    return FALLBACK_NEWS;
    
  } catch (error) {
    console.error('Error fetching news:', error);
    return FALLBACK_NEWS;
  }
}

// Fungsi untuk mendapatkan trending topics Surabaya
export async function getSurabayaTrendingTopics() {
  try {
    const news = await fetchSurabayaEconomicNews();
    
    // Analisis kata kunci dari berita
    const wordFrequency = {};
    news.forEach(article => {
      const words = article.title.toLowerCase().split(/\s+/);
      words.forEach(word => {
        if (word.length > 3 && !['surabaya', 'ekonomi', 'yang', 'dengan', 'untuk'].includes(word)) {
          wordFrequency[word] = (wordFrequency[word] || 0) + 1;
        }
      });
    });
    
    // Ambil 5 kata teratas
    const sortedWords = Object.entries(wordFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([word]) => word);
    
    return sortedWords;
  } catch (error) {
    return ['gaji', 'investasi', 'properti', 'UMK', 'biaya hidup'];
  }
}

// Fungsi untuk mendapatkan artikel berdasarkan ID
export async function getArticleById(articleId) {
  const news = await fetchSurabayaEconomicNews();
  return news.find(article => article.id === parseInt(articleId));
}

// Fungsi untuk mendapatkan artikel terkait
export async function getRelatedArticles(articleId, category) {
  const news = await fetchSurabayaEconomicNews();
  return news
    .filter(article => 
      article.id !== parseInt(articleId) && 
      article.category === category
    )
    .slice(0, 3);
}

// Implementasi API (untuk referensi)
async function fetchNewsFromNewsAPI() {
  const apiKey = NEWS_API_CONFIG.apiKeys.newsapi;
  const randomKeyword = SURABAYA_KEYWORDS[Math.floor(Math.random() * SURABAYA_KEYWORDS.length)];
  
  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(randomKeyword)}&language=id&sortBy=publishedAt&pageSize=10&apiKey=${apiKey}`
    );
    
    if (!response.ok) throw new Error('NewsAPI request failed');
    
    const data = await response.json();
    
    return data.articles.map((article, index) => ({
      id: index + 1,
      title: article.title || 'Tanpa Judul',
      category: getCategoryFromTitle(article.title),
      date: article.publishedAt || new Date().toISOString(),
      readTime: `${Math.floor(Math.random() * 5) + 3} min read`,
      excerpt: article.description || 'Tidak ada deskripsi tersedia',
      image: article.urlToImage || getFallbackImage(getCategoryFromTitle(article.title)),
      premium: Math.random() > 0.7,
      source: article.source?.name || 'Tidak diketahui'
    }));
  } catch (error) {
    throw error;
  }
}

// Helper functions
function getCategoryFromTitle(title) {
  if (!title) return 'umum';
  
  const titleLower = title.toLowerCase();
  const categories = {
    'gaji': ['gaji', 'umk', 'upah', 'pendapatan'],
    'biaya-hidup': ['biaya', 'hidup', 'harga', 'inflasi'],
    'properti': ['properti', 'rumah', 'tanah', 'sewa'],
    'infrastruktur': ['infrastruktur', 'kereta', 'jalan', 'proyek'],
    'investasi': ['investasi', 'saham', 'reksadana', 'emas'],
    'industri': ['industri', 'pabrik', 'manufaktur'],
    'teknologi': ['startup', 'teknologi', 'digital', 'fintech'],
    'karir': ['kerja', 'karir', 'lowongan', 'pekerjaan']
  };
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => titleLower.includes(keyword))) {
      return category;
    }
  }
  
  return 'umum';
}

function getFallbackImage(category) {
  const images = {
    'gaji': 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'biaya-hidup': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'properti': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'infrastruktur': 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'investasi': 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'industri': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'teknologi': 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'karir': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'umum': 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  };
  
  return images[category] || images['umum'];
}