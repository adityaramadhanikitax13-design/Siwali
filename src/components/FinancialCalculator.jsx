import React, { useState, useEffect } from 'react';
import FinancialAnalysisResult from './FinancialAnalysisResult';

function FinancialCalculator() {
  const [formData, setFormData] = useState({
    salary: '',
    status: 'single',
    housing: '',
    food: '',
    transportation: '',
    debt: '0'
  })

  const [showAnalysis, setShowAnalysis] = useState(false)
  const [tokensUsed, setTokensUsed] = useState(0)
  const [isPremium, setIsPremium] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validasi input
    const requiredFields = ['salary', 'housing', 'food', 'transportation']
    const isValid = requiredFields.every(field => {
      const value = parseFloat(formData[field])
      return !isNaN(value) && value > 0
    })

    if (!isValid) {
      alert('Harap isi semua field dengan nilai yang valid')
      return
    }

    // Cek token untuk free user
    if (!isPremium && tokensUsed >= 3) {
      alert('Anda telah mencapai batas analisis gratis. Upgrade ke Premium untuk analisis tanpa batas!')
      window.location.hash = 'premium'
      return
    }

    // Convert to numbers
    const analysisData = {
      salary: parseFloat(formData.salary),
      status: formData.status,
      housing: parseFloat(formData.housing),
      food: parseFloat(formData.food),
      transportation: parseFloat(formData.transportation),
      debt: parseFloat(formData.debt) || 0
    }

    // Simpan data untuk analisis
    localStorage.setItem('siwali_analysis_data', JSON.stringify(analysisData))
    
    // Tambah token used untuk free user
    if (!isPremium) {
      setTokensUsed(prev => prev + 1)
      localStorage.setItem('siwali_tokens_used', tokensUsed + 1)
    }

    // Tampilkan analisis
    setShowAnalysis(true)
  }

  // Load tokens used dari localStorage
  useEffect(() => {
    const savedTokens = localStorage.getItem('siwali_tokens_used')
    if (savedTokens) {
      setTokensUsed(parseInt(savedTokens))
    }
  }, [])

  if (showAnalysis) {
    const analysisData = JSON.parse(localStorage.getItem('siwali_analysis_data') || '{}')
    return <FinancialAnalysisResult data={analysisData} onReset={() => setShowAnalysis(false)} />
  }

  return (
    <section id="calculator" className="px-6 md:px-40 py-16">
      <div className="max-w-[960px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Cek Kondisi Finansial Anda</h2>
          <p className="text-gray-600">Isi data Anda dan dapatkan insight berbasis data Surabaya</p>
          
          {/* Token Counter */}
          {!isPremium && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mt-4">
              <span className="material-symbols-outlined text-sm">bolt</span>
              Sisa Token: {Math.max(0, 3 - tokensUsed)}/3 (Gratis)
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Gaji Input */}
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">Gaji Bersih per Bulan</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
                <input 
                  type="number" 
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="5000000" 
                  required
                  min="1000000"
                  className="w-full h-12 pl-12 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">Status</label>
              <select 
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              >
                <option value="single">Single</option>
                <option value="married_no_kids">Menikah (Tanpa Anak)</option>
                <option value="married_1_kid">Menikah (1 Anak)</option>
                <option value="married_2_plus_kids">Menikah (2+ Anak)</option>
              </select>
            </div>

            {/* Biaya Tempat Tinggal */}
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">Biaya Tempat Tinggal / Bulan</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
                <input 
                  type="number" 
                  name="housing"
                  value={formData.housing}
                  onChange={handleChange}
                  placeholder="1500000" 
                  required
                  min="0"
                  className="w-full h-12 pl-12 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Kos, kontrakan, atau cicilan rumah</p>
            </div>

            {/* Biaya Makan */}
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">Biaya Makan / Bulan</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
                <input 
                  type="number" 
                  name="food"
                  value={formData.food}
                  onChange={handleChange}
                  placeholder="1500000" 
                  required
                  min="0"
                  className="w-full h-12 pl-12 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            {/* Biaya Transport */}
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">Biaya Transport / Bulan</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
                <input 
                  type="number" 
                  name="transportation"
                  value={formData.transportation}
                  onChange={handleChange}
                  placeholder="500000" 
                  required
                  min="0"
                  className="w-full h-12 pl-12 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            {/* Cicilan (Optional) */}
            <div>
              <label className="block text-sm font-bold mb-2 text-gray-900">Cicilan / Utang per Bulan (Opsional)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
                <input 
                  type="number" 
                  name="debt"
                  value={formData.debt}
                  onChange={handleChange}
                  placeholder="0" 
                  min="0"
                  className="w-full h-12 pl-12 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!isPremium && tokensUsed >= 3}
            >
              <span className="material-symbols-outlined">analytics</span>
              {!isPremium && tokensUsed >= 3 ? 'Token Habis - Upgrade ke Premium' : 'Lihat Kondisi Saya'}
            </button>

            {/* Info */}
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <span className="material-symbols-outlined text-blue-600 text-xl">info</span>
              <div className="flex-1">
                <p className="text-sm text-gray-700">
                  {isPremium 
                    ? '✅ Anda pengguna Premium - analisis tanpa batas dengan data real-time Surabaya'
                    : `Akun gratis mendapat 3 token analisis per hari. Upgrade ke Premium untuk akses tanpa batas.`
                  }
                </p>
                {!isPremium && (
                  <button 
                    type="button"
                    onClick={() => window.location.hash = 'premium'}
                    className="mt-2 text-sm font-bold text-blue-600 hover:underline"
                  >
                    Upgrade ke Premium sekarang →
                  </button>
                )}
              </div>
            </div>

            {/* Preview Quick Calculation */}
            {formData.salary && formData.housing && formData.food && formData.transportation && (
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-300">
                <h4 className="font-bold mb-2 text-sm text-gray-900">Preview Cepat:</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Total Pengeluaran:</span>
                    <p className="font-bold text-gray-900">
                      Rp {(parseFloat(formData.housing || 0) + parseFloat(formData.food || 0) + parseFloat(formData.transportation || 0) + parseFloat(formData.debt || 0)).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Sisa:</span>
                    <p className={`font-bold ${(parseFloat(formData.salary || 0) - (parseFloat(formData.housing || 0) + parseFloat(formData.food || 0) + parseFloat(formData.transportation || 0) + parseFloat(formData.debt || 0))) < 0 ? 'text-red-600' : 'text-green-600'}`}>
                      Rp {(parseFloat(formData.salary || 0) - (parseFloat(formData.housing || 0) + parseFloat(formData.food || 0) + parseFloat(formData.transportation || 0) + parseFloat(formData.debt || 0))).toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default FinancialCalculator;