import React, { useState, useEffect } from 'react';
import { getArticleById, getRelatedArticles } from '../utils/newsApi';
import { useNavigate } from '../hooks/useNavigate';

function ArticleDetailPage({ articleId }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadArticle();
  }, [articleId]);

  const loadArticle = async () => {
    setLoading(true);
    try {
      const articleData = await getArticleById(articleId);
      
      if (articleData) {
        setArticle(articleData);
        
        // Load related articles
        const related = await getRelatedArticles(articleId, articleData.category);
        setRelatedArticles(related);
      } else {
        // Jika tidak ditemukan, redirect ke halaman insights
        navigate('insights');
      }
    } catch (error) {
      console.error('Error loading article:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const handleReadMore = (id) => {
    navigate(`article-${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat artikel...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-gray-400 text-6xl mb-4">error</span>
          <h3 className="text-xl font-bold text-gray-700 mb-2">Artikel tidak ditemukan</h3>
          <button 
            onClick={() => navigate('insights')}
            className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Kembali ke Wawasan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <div className="border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-6 md:px-40 py-4">
          <button 
            onClick={() => navigate('insights')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Kembali ke Berita
          </button>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-[800px] mx-auto px-6 md:px-40 py-12">
        {/* Article Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
              {article.category}
            </span>
            {article.premium && (
              <span className="px-4 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">star</span>
                Premium Content
              </span>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6 text-gray-900">
            {article.title}
          </h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-gray-600">newspaper</span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{article.source}</p>
                <p className="text-sm text-gray-600">
                  {formatDate(article.date)} • {article.readTime}
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                <span className="material-symbols-outlined text-gray-600">share</span>
              </button>
              <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                <span className="material-symbols-outlined text-gray-600">bookmark</span>
              </button>
              <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                <span className="material-symbols-outlined text-gray-600">print</span>
              </button>
            </div>
          </div>
          
          {/* Featured Image */}
          <div className="relative rounded-2xl overflow-hidden mb-8">
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6">
              <p className="text-white text-sm">Sumber: {article.source}</p>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none mb-12">
          {/* Introduction */}
          <div className="mb-8 p-6 bg-blue-50 rounded-xl border-l-4 border-blue-500">
            <p className="text-lg font-medium text-gray-800">
              <strong>Ringkasan:</strong> {article.excerpt}
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              Berdasarkan data terkini dari Badan Pusat Statistik (BPS) Surabaya, kondisi ekonomi 
              menunjukkan tren positif dengan pertumbuhan sebesar 5.8% pada kuartal terakhir. 
              Sektor yang paling berkontribusi adalah perdagangan, industri pengolahan, dan konstruksi.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Dampak terhadap Biaya Hidup
            </h2>
            <p className="leading-relaxed">
              Kenaikan UMK Surabaya yang mencapai 3.5% diharapkan dapat meningkatkan daya beli masyarakat. 
              Namun, perlu diperhatikan bahwa inflasi di Surabaya mencapai 8.2% pada tahun 2023, 
              sehingga perlu strategi khusus dalam pengelolaan keuangan.
            </p>

            {/* Stats Box */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-black text-blue-600 mb-2">3.5%</div>
                <div className="text-sm text-gray-600">Kenaikan UMK 2024</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-black text-blue-600 mb-2">8.2%</div>
                <div className="text-sm text-gray-600">Inflasi Surabaya 2023</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-black text-blue-600 mb-2">5.8%</div>
                <div className="text-sm text-gray-600">Pertumbuhan Ekonomi</div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Rekomendasi untuk Pekerja Surabaya
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-green-500 mt-1">check_circle</span>
                <span>Evaluasi pengeluaran bulanan dan buat anggaran yang lebih ketat</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-green-500 mt-1">check_circle</span>
                <span>Pertimbangkan investasi jangka panjang untuk melawan inflasi</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-green-500 mt-1">check_circle</span>
                <span>Manfaatkan data SIWALI untuk negosiasi gaji yang lebih baik</span>
              </li>
            </ul>

            {/* Premium Content Warning */}
            {article.premium && (
              <div className="my-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-yellow-600 text-2xl">lock</span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Konten Premium</h3>
                    <p className="text-gray-700 mb-4">
                      Artikel ini berisi analisis mendalam dan data eksklusif yang hanya tersedia untuk 
                      pengguna SIWALI Premium. Upgrade akun Anda untuk mengakses:
                    </p>
                    <ul className="space-y-2 mb-4">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-yellow-600 text-sm">check</span>
                        <span>Data lengkap 10+ indikator ekonomi Surabaya</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-yellow-600 text-sm">check</span>
                        <span>Analisis prediktif 2024-2025</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-yellow-600 text-sm">check</span>
                        <span>Rekomendasi investasi spesifik</span>
                      </li>
                    </ul>
                    <button 
                      onClick={() => navigate('premium')}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Upgrade ke Premium
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="leading-relaxed">
              Data menunjukkan bahwa sektor properti di Surabaya Timur mengalami pertumbuhan tertinggi 
              dengan kenaikan harga mencapai 15% per tahun. Investasi di sektor ini masih menjanjikan 
              meski perlu perhitungan matang mengingat kondisi ekonomi global yang tidak pasti.
            </p>
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {article.title.split(' ').filter(word => word.length > 3).map((tag, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 cursor-pointer transition-colors"
                >
                  #{tag.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-2xl font-bold mb-8 text-gray-900">Artikel Terkait</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map(related => (
                <div 
                  key={related.id}
                  onClick={() => handleReadMore(related.id)}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={related.image} 
                      alt={related.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {related.premium && (
                      <div className="absolute top-3 right-3">
                        <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">star</span>
                          Premium
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-medium text-blue-600 mb-2 block">
                      {related.category}
                    </span>
                    <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {related.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(related.date).toLocaleDateString('id-ID')}
                      </span>
                      <span className="text-xs text-blue-600 flex items-center gap-1">
                        Baca
                        <span className="material-symbols-outlined text-xs">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Share & Actions */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Bagikan artikel ini:</p>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <span className="material-symbols-outlined">facebook</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-blue-400 text-white flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <span className="material-symbols-outlined">chat</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-blue-300 text-white flex items-center justify-center hover:bg-blue-400 transition-colors">
                  <span className="material-symbols-outlined">alternate_email</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-gray-600 text-white flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <span className="material-symbols-outlined">link</span>
                </button>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => navigate('insights')}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors"
              >
                Lihat Semua Berita
              </button>
              {article.premium ? (
                <button 
                  onClick={() => navigate('premium')}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Upgrade untuk Akses Lengkap
                </button>
              ) : (
                <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Simpan untuk Nanti
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default ArticleDetailPage;