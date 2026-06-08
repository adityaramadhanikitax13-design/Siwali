import React, { useState, useEffect } from 'react';
import { fetchSurabayaEconomicNews, getSurabayaTrendingTopics } from '../utils/newsApi';
import { useNavigate } from '../hooks/useNavigate';

function InsightsPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('semua');
  const [trendingTopics, setTrendingTopics] = useState([]);
  const [lastUpdated, setLastUpdated] = useState('');
  const navigate = useNavigate();

  const categories = [
    { id: 'semua', name: 'Semua Kategori' },
    { id: 'gaji', name: 'Gaji & UMK' },
    { id: 'biaya-hidup', name: 'Biaya Hidup' },
    { id: 'properti', name: 'Properti' },
    { id: 'infrastruktur', name: 'Infrastruktur' },
    { id: 'investasi', name: 'Investasi' },
    { id: 'teknologi', name: 'Teknologi' },
    { id: 'industri', name: 'Industri' }
  ];

  useEffect(() => {
    loadNews();
    
    // Auto-refresh setiap 30 menit
    const interval = setInterval(loadNews, 30 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const loadNews = async () => {
    setLoading(true);
    try {
      const [newsData, topics] = await Promise.all([
        fetchSurabayaEconomicNews(),
        getSurabayaTrendingTopics()
      ]);
      
      setArticles(newsData);
      setTrendingTopics(topics);
      setLastUpdated(new Date().toLocaleTimeString('id-ID'));
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = selectedCategory === 'semua' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const handleReadMore = (id) => {
    navigate(`article-${id}`);
  };

  return (
    <>
      {/* Hero Section Wawasan */}
      <section className="px-6 md:px-40 py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-bold uppercase tracking-wider mb-6">
              Pusat Wawasan Finansial
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6 text-gray-900">
              Update Terkini Ekonomi Surabaya
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Dapatkan insight berbasis data tentang gaji, biaya hidup, investasi, dan perkembangan ekonomi di Surabaya.
            </p>
            
            {/* Last Updated & Refresh */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <div className="text-sm text-gray-600">
                <span className="material-symbols-outlined align-middle text-sm mr-1">schedule</span>
                Terakhir diperbarui: {lastUpdated || 'Memuat...'}
              </div>
              <button 
                onClick={loadNews}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-sm">
                  {loading ? 'refresh' : 'sync'}
                </span>
                {loading ? 'Memuat...' : 'Perbarui'}
              </button>
            </div>
          </div>

          {/* Trending Topics */}
          <div className="mb-12">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Trending di Surabaya:</h3>
            <div className="flex flex-wrap gap-3">
              {trendingTopics.map((topic, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const categoryMap = {
                      'gaji': 'gaji',
                      'investasi': 'investasi',
                      'properti': 'properti',
                      'umk': 'gaji',
                      'biaya': 'biaya-hidup'
                    };
                    
                    const category = categoryMap[topic] || 'semua';
                    setSelectedCategory(category);
                    document.getElementById('articles-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-blue-600 text-sm">trending_up</span>
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-black text-blue-600 mb-2">{articles.length}</div>
              <div className="text-sm text-gray-600">Artikel Terbaru</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-black text-blue-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">Update Otomatis</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-black text-blue-600 mb-2">10+</div>
              <div className="text-sm text-gray-600">Sumber Berita</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-2xl font-black text-blue-600 mb-2">Real-time</div>
              <div className="text-sm text-gray-600">Data Surabaya</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="px-6 md:px-40 py-8 bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section id="articles-section" className="px-6 md:px-40 py-16">
        <div className="max-w-[1200px] mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Memuat berita terbaru...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article) => (
                  <div 
                    key={article.id} 
                    className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200 group"
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {article.premium && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                            <span className="material-symbols-outlined text-sm">star</span>
                            Premium
                          </span>
                        </div>
                      )}
                      
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium px-3 py-1 rounded-full">
                        {article.category}
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-xs text-white/90 bg-black/50 px-2 py-1 rounded">
                          {article.source}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-500">
                          {new Date(article.date).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          {article.readTime}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <button 
                          onClick={() => handleReadMore(article.id)}
                          className="text-blue-600 font-medium hover:text-blue-800 transition-colors flex items-center gap-1"
                        >
                          Baca Selengkapnya
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                        
                        {article.premium ? (
                          <button 
                            onClick={() => navigate('premium')}
                            className="text-xs text-orange-600 flex items-center gap-1 hover:text-orange-700"
                          >
                            <span className="material-symbols-outlined text-sm">lock</span>
                            Akses Premium
                          </button>
                        ) : (
                          <span className="text-xs text-gray-500">Gratis</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredArticles.length === 0 && (
                <div className="text-center py-16">
                  <span className="material-symbols-outlined text-gray-400 text-6xl mb-4">search_off</span>
                  <h3 className="text-xl font-bold text-gray-700 mb-2">Tidak ada artikel ditemukan</h3>
                  <p className="text-gray-500 mb-4">Coba pilih kategori lain atau perbarui berita.</p>
                  <button 
                    onClick={loadNews}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Perbarui Berita
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Live News Ticker */}
      {articles.length > 0 && (
        <section className="px-6 md:px-40 py-4 bg-blue-600 text-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center gap-4 overflow-hidden">
              <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
                <span className="material-symbols-outlined animate-pulse">newspaper</span>
                <span className="font-bold">BERITA TERBARU:</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="animate-marquee whitespace-nowrap">
                  {articles.slice(0, 3).map((article, index) => (
                    <span key={index} className="mx-8">
                      {article.title} • 
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Subscription */}
      <section className="px-6 md:px-40 py-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Dapatkan Update Harian</h3>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              Berlangganan newsletter kami untuk mendapatkan analisis ekonomi Surabaya langsung ke email Anda. Update otomatis dari 10+ sumber terpercaya.
            </p>
            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Email Anda"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors">
                Berlangganan
              </button>
            </div>
            <p className="text-sm opacity-75 mt-4 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">verified</span>
              5,000+ profesional Surabaya sudah berlangganan
            </p>
          </div>
        </div>
      </section>

      {/* Tambahkan style untuk marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          display: inline-block;
          padding-left: 100%;
        }
      `}</style>
    </>
  );
}

export default InsightsPage;