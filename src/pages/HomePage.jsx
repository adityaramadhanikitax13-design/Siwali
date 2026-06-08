import React from 'react';
import FinancialCalculator from '../components/FinancialCalculator';

function HomePage() {
  return (
    <>
      {/* Hero Section with Value Proposition */}
      <section className="px-6 md:px-40 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-bold uppercase tracking-wider mb-6">
              Decision Support Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em] mb-6 text-gray-900">
              Apakah Gaji Anda<br />
              <span className="text-blue-600">Cukup untuk Hidup</span><br />
              di Surabaya?
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Platform berbasis data yang membantu Anda memahami kondisi finansial secara objektif. Bukan janji kekayaan, tapi kejelasan posisi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#calculator" className="flex items-center justify-center rounded-lg h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold shadow-lg transition-all">
                Cek Kondisi Finansial Saya
              </a>
              <a href="#premium" className="flex items-center justify-center rounded-lg h-14 px-8 border-2 border-blue-600 text-blue-600 text-base font-bold hover:bg-blue-50 transition-all">
                Lihat Paket Premium
              </a>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6 rounded-xl bg-white border border-gray-300">
              <div className="text-4xl font-black text-blue-600 mb-2">5,000+</div>
              <div className="text-sm text-gray-600">Analisis Finansial Diberikan</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-white border border-gray-300">
              <div className="text-4xl font-black text-blue-600 mb-2">99%</div>
              <div className="text-sm text-gray-600">Akurasi Data Surabaya</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-white border border-gray-300">
              <div className="text-4xl font-black text-blue-600 mb-2">AI-Powered</div>
              <div className="text-sm text-gray-600">Rekomendasi Personal</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="px-6 md:px-40 py-16 bg-gray-50">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Masalah yang Sering Dihadapi</h2>
            <p className="text-gray-600">Jangan biarkan keputusan finansial Anda berdasarkan asumsi</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-xl border-l-4 border-red-500">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-red-500 text-3xl">error</span>
                <div>
                  <h3 className="font-bold mb-2 text-gray-900">Tidak Tahu Gaji Benar-Benar Cukup</h3>
                  <p className="text-sm text-gray-600">Mengandalkan UMK, cerita teman, atau feeling pribadi tanpa data konkret</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white rounded-xl border-l-4 border-red-500">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-red-500 text-3xl">warning</span>
                <div>
                  <h3 className="font-bold mb-2 text-gray-900">Informasi Tidak Terstruktur</h3>
                  <p className="text-sm text-gray-600">Data biaya hidup tersebar dan sulit dipercaya kebenarannya</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white rounded-xl border-l-4 border-red-500">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-red-500 text-3xl">help</span>
                <div>
                  <h3 className="font-bold mb-2 text-gray-900">Takut Salah Langkah</h3>
                  <p className="text-sm text-gray-600">Bingung saat negosiasi gaji atau merencanakan gaya hidup</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white rounded-xl border-l-4 border-red-500">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-red-500 text-3xl">trending_down</span>
                <div>
                  <h3 className="font-bold mb-2 text-gray-900">Tidak Ada Alat Kredibel</h3>
                  <p className="text-sm text-gray-600">Belum ada platform sederhana yang menghubungkan gaji dengan biaya hidup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kalkulator Section dengan analisis AI */}
      <FinancialCalculator />

      {/* How It Works */}
      <section className="px-6 md:px-40 py-16 bg-gray-50">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Bagaimana SIWALI Bekerja?</h2>
            <p className="text-gray-600">Proses sederhana, insight yang powerful</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">1</div>
              <h3 className="font-bold mb-2 text-gray-900">Input Data</h3>
              <p className="text-sm text-gray-600">Masukkan gaji dan pengeluaran utama Anda</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2 text-gray-900">Analisis AI</h3>
              <p className="text-sm text-gray-600">AI menganalisis dengan data Surabaya terkini</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2 text-gray-900">Insight Objektif</h3>
              <p className="text-sm text-gray-600">Dapatkan status finansial dan rekomendasi AI</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-4">4</div>
              <h3 className="font-bold mb-2 text-gray-900">Ambil Aksi</h3>
              <p className="text-sm text-gray-600">Buat keputusan finansial yang lebih baik</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="px-6 md:px-40 py-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Kenapa Pilih SIWALI?</h2>
            <p className="text-gray-600">Platform yang fokus pada kejelasan, bukan janji kosong</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-xl border border-gray-300 hover:shadow-xl transition-all">
              <span className="material-symbols-outlined text-blue-600 text-5xl mb-4 block">psychology</span>
              <h3 className="text-xl font-bold mb-3 text-gray-900">AI-Powered Analysis</h3>
              <p className="text-gray-600">Analisis mendalam oleh AI dengan data Surabaya real-time</p>
            </div>
            <div className="p-8 bg-white rounded-xl border border-gray-300 hover:shadow-xl transition-all">
              <span className="material-symbols-outlined text-blue-600 text-5xl mb-4 block">verified</span>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Data Surabaya Real-time</h3>
              <p className="text-gray-600">Database biaya hidup Surabaya yang selalu diperbarui</p>
            </div>
            <div className="p-8 bg-white rounded-xl border border-gray-300 hover:shadow-xl transition-all">
              <span className="material-symbols-outlined text-blue-600 text-5xl mb-4 block">person</span>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Rekomendasi Personal</h3>
              <p className="text-gray-600">Rekomendasi spesifik berdasarkan kondisi Anda</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-40 py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sudah Siap Memahami Kondisi Finansial Anda?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan pekerja Surabaya yang sudah membuat keputusan lebih cerdas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#calculator" className="flex items-center justify-center rounded-lg h-14 px-8 bg-white text-blue-600 text-base font-bold shadow-lg hover:bg-gray-100 transition-all">
              Mulai Analisis Gratis
            </a>
            <a href="#premium" className="flex items-center justify-center rounded-lg h-14 px-8 border-2 border-white text-white text-base font-bold hover:bg-white/10 transition-all">
              Lihat Paket Premium
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;