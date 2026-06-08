import React from 'react'

function ComparisonTable() {
  return (
    <>
      <section className="px-6 md:px-40 pt-16">
        <div className="max-w-[960px] mx-auto">
          <h3 className="text-xl md:text-2xl font-bold text-[#0d121b] dark:text-white border-b border-[#e7ebf3] dark:border-gray-800 pb-4">Perbandingan Fitur Detail</h3>
        </div>
      </section>

      <section className="px-6 md:px-40 py-8 mb-20">
        <div className="max-w-[960px] mx-auto overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800">
                <th className="p-4 text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Fitur</th>
                <th className="p-4 text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-center">Gratis</th>
                <th className="p-4 text-sm font-bold text-primary uppercase tracking-wider text-center">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e7ebf3] dark:divide-gray-800">
              <tr>
                <td className="p-4 text-sm font-medium">Batas Simulasi (Token)</td>
                <td className="p-4 text-sm text-center">5 / Bulan</td>
                <td className="p-4 text-sm font-bold text-center text-primary">Tanpa Batas</td>
              </tr>
              <tr>
                <td className="p-4 text-sm font-medium">Analisis Biaya Hidup Surabaya</td>
                <td className="p-4 text-sm text-center">Data 2023 (Lama)</td>
                <td className="p-4 text-sm font-bold text-center text-primary">Real-time & Update Mingguan</td>
              </tr>
              <tr>
                <td className="p-4 text-sm font-medium">Ekspor Laporan (PDF)</td>
                <td className="p-4 text-sm text-center">
                  <span className="material-symbols-outlined text-gray-300">close</span>
                </td>
                <td className="p-4 text-sm text-center">
                  <span className="material-symbols-outlined text-primary font-bold">check</span>
                </td>
              </tr>
              <tr>
                <td className="p-4 text-sm font-medium">AI Advisor (Chatbot)</td>
                <td className="p-4 text-sm text-center">Terbatas (10 chat)</td>
                <td className="p-4 text-sm font-bold text-center text-primary">Akses Penuh 24/7</td>
              </tr>
              <tr>
                <td className="p-4 text-sm font-medium">Penyelarasan Gaji UMK Surabaya</td>
                <td className="p-4 text-sm text-center">Hanya Estimasi</td>
                <td className="p-4 text-sm font-bold text-center text-primary">Akurasi 99% (Basis Data SIWALI)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

export default ComparisonTable