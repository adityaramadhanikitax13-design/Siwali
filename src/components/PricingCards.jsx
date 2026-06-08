import React from 'react'

function PricingCards() {
  return (
    <section className="px-6 md:px-40 py-8">
      <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Plan Card */}
        <div className="flex flex-col gap-6 rounded-xl border border-solid border-[#cfd7e7] dark:border-gray-800 bg-white dark:bg-gray-900 p-8 transition-all hover:shadow-xl">
          <div className="flex flex-col gap-2">
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-widest">Akun Gratis</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-[#0d121b] dark:text-white text-4xl font-black tracking-[-0.033em]">Rp 0</span>
              <span className="text-gray-500 dark:text-gray-400 text-base font-medium">/ selamanya</span>
            </div>
            <p className="text-sm text-gray-500">Cocok untuk sekedar eksplorasi awal.</p>
          </div>
          <button className="flex items-center justify-center rounded-lg h-12 px-4 bg-[#e7ebf3] dark:bg-gray-800 text-[#0d121b] dark:text-white text-base font-bold hover:bg-gray-200 transition-colors">
            Mulai Sekarang
          </button>
          <div className="h-px bg-[#e7ebf3] dark:bg-gray-800 w-full"></div>
          <div className="flex flex-col gap-4">
            <div className="text-sm flex gap-3 items-center">
              <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
              <span className="dark:text-gray-300">5 Token simulasi / bulan</span>
            </div>
            <div className="text-sm flex gap-3 items-center">
              <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
              <span className="dark:text-gray-300">Laporan ringkasan dasar</span>
            </div>
            <div className="text-sm flex gap-3 items-center">
              <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
              <span className="dark:text-gray-300">Akses data umum terbatas</span>
            </div>
            <div className="text-sm flex gap-3 items-center">
              <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
              <span className="dark:text-gray-300">Komunitas SIWALI</span>
            </div>
          </div>
        </div>

        {/* Premium Plan Card */}
        <div className="relative flex flex-col gap-6 rounded-xl border-2 border-solid border-primary bg-white dark:bg-gray-900 p-8 shadow-2xl transition-all transform hover:-translate-y-1">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-gold text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1">
            <span className="material-symbols-outlined text-sm leading-none">star</span>
            Paling Populer
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-primary text-sm font-bold uppercase tracking-widest">Paket Premium</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-[#0d121b] dark:text-white text-4xl font-black tracking-[-0.033em]">Rp 10.000</span>
              <span className="text-gray-500 dark:text-gray-400 text-base font-medium">/ bulan</span>
            </div>
            <p className="text-sm text-gray-500">Investasi lengkap untuk kesejahteraan finansial.</p>
          </div>
          <button className="flex items-center justify-center rounded-lg h-12 px-4 bg-primary text-white text-base font-bold shadow-md hover:bg-blue-700 transition-colors">
            Upgrade Sekarang
          </button>
          <div className="h-px bg-[#e7ebf3] dark:bg-gray-800 w-full"></div>
          <div className="flex flex-col gap-4">
            <div className="text-sm flex gap-3 items-center font-semibold">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="dark:text-gray-100">Token tak terbatas</span>
            </div>
            <div className="text-sm flex gap-3 items-center font-semibold">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="dark:text-gray-100">Laporan PDF mendalam (Exportable)</span>
            </div>
            <div className="text-sm flex gap-3 items-center font-semibold">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="dark:text-gray-100">AI Chat Advisor 24/7</span>
            </div>
            <div className="text-sm flex gap-3 items-center font-semibold">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="dark:text-gray-100">Data biaya hidup real-time Surabaya</span>
            </div>
            <div className="text-sm flex gap-3 items-center font-semibold">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="dark:text-gray-100">Prioritas Dukungan Pelanggan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingCards