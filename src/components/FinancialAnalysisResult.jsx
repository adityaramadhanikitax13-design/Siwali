import React, { useState, useEffect, useMemo, useCallback } from 'react';

// Component untuk menampilkan hasil analisis AI yang diperbarui (tanpa chart.js)
function FinancialAnalysisResult({ data, onReset }) {
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [investmentAdvice, setInvestmentAdvice] = useState(null);

  // Data biaya hidup Surabaya - dipindahkan ke useMemo untuk optimasi
  const surabayaCostData = useMemo(() => ({
    single: {
      minimal: 3500000,
      nyaman: 6000000,
      mewah: 10000000,
      label: 'Lajang'
    },
    married_no_kids: {
      minimal: 5500000,
      nyaman: 8500000,
      mewah: 15000000,
      label: 'Menikah (tanpa anak)'
    },
    married_1_kid: {
      minimal: 7000000,
      nyaman: 11000000,
      mewah: 18000000,
      label: 'Menikah (1 anak)'
    },
    married_2_plus_kids: {
      minimal: 8500000,
      nyaman: 13000000,
      mewah: 22000000,
      label: 'Menikah (2+ anak)'
    }
  }), []);

  // Hitung data finansial dasar
  const financialCalculations = useMemo(() => {
    const totalExpenses = 
      data.housing + 
      data.food + 
      data.transportation + 
      data.debt;
    
    const remainingMoney = data.salary - totalExpenses;
    const expensePercentage = (totalExpenses / data.salary) * 100;
    const savingsPercentage = (remainingMoney / data.salary) * 100;
    
    return {
      totalExpenses,
      remainingMoney,
      expensePercentage,
      savingsPercentage
    };
  }, [data]);

  // Tentukan status finansial
  const determineFinancialStatus = useCallback((remainingMoney, expensePercentage) => {
    if (remainingMoney < 0) {
      return {
        status: 'DEFISIT',
        color: 'text-red-600',
        bgColor: 'bg-red-50 border-red-200',
        icon: '⚠️',
        description: 'Pengeluaran melebihi pendapatan',
        level: 'critical',
        severity: 'high'
      };
    } else if (remainingMoney < 1000000) {
      return {
        status: 'KRITIS',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50 border-orange-200',
        icon: '⚠️',
        description: 'Dana darurat sangat rendah',
        level: 'warning',
        severity: 'medium'
      };
    } else if (remainingMoney < 2000000) {
      return {
        status: 'AMAN',
        color: 'text-green-600',
        bgColor: 'bg-green-50 border-green-200',
        icon: '✅',
        description: 'Kondisi stabil tapi perlu perbaikan',
        level: 'stable',
        severity: 'low'
      };
    } else if (expensePercentage > 80) {
      return {
        status: 'WASPADA',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50 border-yellow-200',
        icon: '📊',
        description: 'Rasio pengeluaran terlalu tinggi',
        level: 'caution',
        severity: 'medium'
      };
    } else {
      return {
        status: 'SEHAT',
        color: 'text-emerald-700',
        bgColor: 'bg-emerald-50 border-emerald-200',
        icon: '💪',
        description: 'Finansial sehat dengan potensi investasi',
        level: 'healthy',
        severity: 'low'
      };
    }
  }, []);

  // Hitung persentase setiap kategori pengeluaran
  const expenseCategories = useMemo(() => {
    const total = financialCalculations.totalExpenses;
    if (total === 0) return [];
    
    return [
      { 
        name: 'Tempat Tinggal', 
        value: data.housing, 
        percentage: (data.housing / total) * 100,
        color: 'bg-blue-500',
        textColor: 'text-blue-600'
      },
      { 
        name: 'Makan & Minum', 
        value: data.food, 
        percentage: (data.food / total) * 100,
        color: 'bg-green-500',
        textColor: 'text-green-600'
      },
      { 
        name: 'Transportasi', 
        value: data.transportation, 
        percentage: (data.transportation / total) * 100,
        color: 'bg-yellow-500',
        textColor: 'text-yellow-600'
      },
      { 
        name: 'Cicilan & Utang', 
        value: data.debt, 
        percentage: (data.debt / total) * 100,
        color: 'bg-red-500',
        textColor: 'text-red-600'
      }
    ].filter(cat => cat.value > 0);
  }, [data, financialCalculations.totalExpenses]);

  // Rekomendasi investasi berdasarkan profil risiko
  const generateInvestmentAdvice = useCallback((remainingMoney, riskProfile = 'moderate') => {
    const investmentOptions = {
      conservative: [
        {
          name: 'Deposito Bank',
          return: '4-6% per tahun',
          risk: 'Rendah',
          minAmount: 1000000,
          description: 'Aman dan terjamin LPS',
          recommendation: 'Baik untuk dana darurat',
          allocation: '30%',
          color: 'bg-green-100',
          borderColor: 'border-green-300'
        },
        {
          name: 'Sukuk Ritel',
          return: '5-7% per tahun',
          risk: 'Rendah',
          minAmount: 1000000,
          description: 'Surat utang pemerintah',
          recommendation: 'Investasi jangka menengah',
          allocation: '20%',
          color: 'bg-blue-100',
          borderColor: 'border-blue-300'
        },
        {
          name: 'Reksadana Pasar Uang',
          return: '3-5% per tahun',
          risk: 'Sangat Rendah',
          minAmount: 10000,
          description: 'Likuiditas tinggi',
          recommendation: 'Tempat parkir dana sementara',
          allocation: '50%',
          color: 'bg-emerald-100',
          borderColor: 'border-emerald-300'
        }
      ],
      moderate: [
        {
          name: 'Reksadana Pendapatan Tetap',
          return: '6-9% per tahun',
          risk: 'Sedang',
          minAmount: 10000,
          description: 'Kombinasi obligasi dan deposito',
          recommendation: 'Portofolio inti',
          allocation: '40%',
          color: 'bg-blue-100',
          borderColor: 'border-blue-300'
        },
        {
          name: 'Reksadana Campuran',
          return: '8-12% per tahun',
          risk: 'Sedang',
          minAmount: 10000,
          description: 'Campuran saham dan obligasi',
          recommendation: 'Pertumbuhan stabil',
          allocation: '30%',
          color: 'bg-purple-100',
          borderColor: 'border-purple-300'
        },
        {
          name: 'Saham Blue Chip',
          return: '10-15% per tahun',
          risk: 'Sedang-Tinggi',
          minAmount: 100000,
          description: 'Saham perusahaan besar',
          recommendation: 'Pilih yang dividen tinggi',
          allocation: '30%',
          color: 'bg-yellow-100',
          borderColor: 'border-yellow-300'
        }
      ],
      aggressive: [
        {
          name: 'Saham Growth',
          return: '15-25% per tahun',
          risk: 'Tinggi',
          minAmount: 100000,
          description: 'Saham pertumbuhan tinggi',
          recommendation: 'Riset fundamental kuat',
          allocation: '40%',
          color: 'bg-orange-100',
          borderColor: 'border-orange-300'
        },
        {
          name: 'Reksadana Saham',
          return: '12-18% per tahun',
          risk: 'Tinggi',
          minAmount: 10000,
          description: 'Dikelola profesional',
          recommendation: 'Diversifikasi otomatis',
          allocation: '30%',
          color: 'bg-red-100',
          borderColor: 'border-red-300'
        },
        {
          name: 'ETF S&P 500',
          return: '10-15% per tahun',
          risk: 'Sedang-Tinggi',
          minAmount: 500000,
          description: 'Indeks pasar AS',
          recommendation: 'Eksposur global',
          allocation: '20%',
          color: 'bg-indigo-100',
          borderColor: 'border-indigo-300'
        },
        {
          name: 'Obligasi Korporasi',
          return: '8-12% per tahun',
          risk: 'Sedang',
          minAmount: 5000000,
          description: 'Surat utang perusahaan',
          recommendation: 'Fixed income berkualitas',
          allocation: '10%',
          color: 'bg-teal-100',
          borderColor: 'border-teal-300'
        }
      ]
    };

    const profile = remainingMoney < 1000000 ? 'conservative' : 
                   remainingMoney < 5000000 ? 'moderate' : 'aggressive';
    
    return {
      profile,
      recommendations: investmentOptions[profile],
      monthlyAllocation: Math.floor(remainingMoney * 0.3), // 30% untuk investasi
      emergencyFund: Math.floor(financialCalculations.totalExpenses * 3),
      riskLevel: profile === 'conservative' ? 'Rendah' : 
                profile === 'moderate' ? 'Sedang' : 'Tinggi',
      profileColor: profile === 'conservative' ? 'green' : 
                   profile === 'moderate' ? 'yellow' : 'red'
    };
  }, [financialCalculations.totalExpenses]);

  // Analisis data utama
  const analyzeFinancialData = useCallback(async () => {
    setLoading(true);
    try {
      const { totalExpenses, remainingMoney, expensePercentage } = financialCalculations;
      const costData = surabayaCostData[data.status] || surabayaCostData.single;
      
      const financialStatus = determineFinancialStatus(remainingMoney, expensePercentage);
      const investmentAdvice = generateInvestmentAdvice(remainingMoney);
      
      // AI Analysis dengan fallback
      let aiRecommendation;
      try {
        aiRecommendation = await getAIRecommendation(data, totalExpenses, remainingMoney);
      } catch (error) {
        aiRecommendation = generateFallbackRecommendation(data, totalExpenses, remainingMoney);
      }

      setAnalysis({
        ...financialStatus,
        ...financialCalculations,
        aiRecommendation,
        surabayaCostData: costData,
        monthlyBudget: {
          needs: Math.floor(data.salary * 0.5),
          wants: Math.floor(data.salary * 0.3),
          savings: Math.floor(data.salary * 0.2)
        },
        debtRatio: data.debt > 0 ? (data.debt / data.salary) * 100 : 0,
        housingRatio: (data.housing / data.salary) * 100
      });

      setInvestmentAdvice(investmentAdvice);
    } catch (error) {
      console.error('Error analyzing data:', error);
      setError('Terjadi kesalahan dalam menganalisis data. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  }, [data, financialCalculations, surabayaCostData, determineFinancialStatus, generateInvestmentAdvice]);

  useEffect(() => {
    analyzeFinancialData();
  }, [analyzeFinancialData]);

  // Fungsi AI Recommendation (disederhanakan)
  const getAIRecommendation = async (userData, totalExpenses, remainingMoney) => {
    return generateFallbackRecommendation(userData, totalExpenses, remainingMoney);
  };

  const generateFallbackRecommendation = (userData, totalExpenses, remainingMoney) => {
    const expenseRatio = (totalExpenses / userData.salary) * 100;
    const costData = surabayaCostData[userData.status] || surabayaCostData.single;
    
    let status = '';
    if (expenseRatio > 90) status = '🚨 KRITIS';
    else if (expenseRatio > 70) status = '⚠️ WASPADA';
    else if (expenseRatio > 50) status = '📊 PERLU PERBAIKAN';
    else status = '✅ SEHAT';

    return `💰 **STATUS FINANSIAL: ${status}**

📈 **ANALISIS DETAIL:**
• Rasio Pengeluaran: ${expenseRatio.toFixed(1)}% dari gaji
• Sisa Uang: Rp ${remainingMoney.toLocaleString('id-ID')}/bulan
• Status Hidup di Surabaya: ${userData.salary >= costData.mewah ? 'Mewah' : userData.salary >= costData.nyaman ? 'Nyaman' : userData.salary >= costData.minimal ? 'Minimal' : 'Di Bawah Standar'}

🎯 **REKOMENDASI UTAMA:**
1. **Dana Darurat**: Targetkan 3-6x pengeluaran bulanan
2. **Rasio Sehat**: Usahakan pengeluaran < 70% dari gaji
3. **Investasi Rutin**: Alokasikan 20-30% dari sisa uang
4. **Review Cicilan**: Pastikan tidak melebihi 30% dari gaji

⚡ **TINDAKAN SEGERA:**
1. Catat semua pengeluaran 30 hari ke depan
2. Buat target tabungan spesifik
3. Konsultasi perencana keuangan jika rasio utang > 40%

💡 **TIP SURABAYA:**
• Transportasi umum (Suroboyo Bus) bisa hemat hingga Rp 500.000/bulan
• Area perumahan di Tropodo/Waru lebih terjangkau
• Pasar tradisional untuk kebutuhan harian lebih murah`;
  };

  // Komponen Chart Sederhana (Custom tanpa library)
  const SimpleBarChart = ({ data, labels, colors }) => {
    const maxValue = Math.max(...data);
    
    return (
      <div className="space-y-2">
        {data.map((value, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-24 text-sm text-gray-600">{labels[index]}</div>
            <div className="flex-1 h-6 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${colors[index]} rounded-full transition-all duration-500`}
                style={{ width: `${(value / maxValue) * 100}%` }}
              ></div>
            </div>
            <div className="w-20 text-right font-medium">
              Rp {value.toLocaleString('id-ID')}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Komponen Progress Circle
  const ProgressCircle = ({ percentage, color, size = 80 }) => {
    const strokeWidth = 8;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    
    return (
      <div className="relative inline-flex items-center justify-center">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className="fill-none stroke-gray-200"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className={`fill-none ${color} transition-all duration-500`}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-center">
          <span className="text-xl font-bold">{percentage.toFixed(0)}%</span>
        </div>
      </div>
    );
  };

  // Loading State
  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Menganalisis Finansial Anda...</h3>
              <p className="text-gray-600">
                SIWALI sedang menghitung analisis mendalam dengan data Surabaya terkini
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <div className="h-1 w-1 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="h-1 w-1 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="h-1 w-1 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-lg w-full">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-3xl">❌</span>
            </div>
            <h3 className="text-xl font-bold text-red-600">Terjadi Kesalahan</h3>
            <p className="text-gray-600 text-center">{error}</p>
            <button 
              onClick={onReset}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-100 to-blue-50 flex items-start justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl p-6 md:p-8 max-w-6xl w-full my-8 max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                <span className="text-2xl text-white">💰</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Laporan Finansial SIWALI</h2>
                <p className="text-gray-600">Analisis mendalam untuk hidup lebih baik di Surabaya</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onReset}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <span>↻</span> Analisis Ulang
            </button>
            <button 
              onClick={() => window.print()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <span>⬇</span> Simpan PDF
            </button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
          {['overview', 'analisis', 'investasi', 'perbandingan'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'overview' && '📊 Overview'}
              {tab === 'analisis' && '🔍 Analisis Detail'}
              {tab === 'investasi' && '📈 Rekomendasi Investasi'}
              {tab === 'perbandingan' && '🏙️ Benchmark Surabaya'}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Status Card */}
            <div className={`${analysis.bgColor} border rounded-2xl p-6 transition-all duration-500`}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl">{analysis.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Status Finansial: 
                        <span className={`ml-2 ${analysis.color}`}>{analysis.status}</span>
                      </h3>
                      <p className="text-gray-600">{analysis.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="bg-white/50 rounded-xl p-4">
                      <p className="text-sm text-gray-600">Gaji Bulanan</p>
                      <p className="text-xl font-bold text-gray-900">
                        Rp {data.salary.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="bg-white/50 rounded-xl p-4">
                      <p className="text-sm text-gray-600">Total Pengeluaran</p>
                      <p className="text-xl font-bold text-red-600">
                        Rp {analysis.totalExpenses.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="bg-white/50 rounded-xl p-4">
                      <p className="text-sm text-gray-600">Sisa Uang</p>
                      <p className={`text-xl font-bold ${
                        analysis.remainingMoney >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        Rp {analysis.remainingMoney.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className="bg-white/50 rounded-xl p-4">
                      <p className="text-sm text-gray-600">Rasio Pengeluaran</p>
                      <p className={`text-xl font-bold ${
                        analysis.expensePercentage > 80 ? 'text-red-600' : 
                        analysis.expensePercentage > 60 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {analysis.expensePercentage.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="w-full md:w-64">
                  <div className="p-4">
                    <h4 className="font-bold mb-4 text-center">Distribusi Pengeluaran</h4>
                    <div className="space-y-3">
                      {expenseCategories.map((category, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }}></div>
                          <div className="flex-1">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm">{category.name}</span>
                              <span className="text-sm font-medium">{category.percentage.toFixed(1)}%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${category.color} rounded-full`}
                                style={{ width: `${category.percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold">50/30/20 Rule</h4>
                  <span className="text-2xl">📋</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Kebutuhan (50%)</span>
                      <span>Rp {analysis.monthlyBudget.needs.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-white rounded-full" 
                        style={{ width: '50%' }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Keinginan (30%)</span>
                      <span>Rp {analysis.monthlyBudget.wants.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-white rounded-full" 
                        style={{ width: '30%' }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Tabungan (20%)</span>
                      <span>Rp {analysis.monthlyBudget.savings.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-white rounded-full" 
                        style={{ width: '20%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold">Potensi Investasi</h4>
                  <span className="text-2xl">📈</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm opacity-90">Dana Investasi/Bulan</p>
                    <p className="text-2xl font-bold">
                      Rp {investmentAdvice?.monthlyAllocation.toLocaleString('id-ID') || '0'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Profil Risiko</p>
                    <p className="text-xl font-bold">{investmentAdvice?.riskLevel || 'Sedang'}</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('investasi')}
                    className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors font-medium"
                  >
                    Lihat Rekomendasi
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-pink-700 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold">Dana Darurat</h4>
                  <span className="text-2xl">🛡️</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm opacity-90">Target (3x pengeluaran)</p>
                    <p className="text-2xl font-bold">
                      Rp {investmentAdvice?.emergencyFund.toLocaleString('id-ID') || '0'}
                    </p>
                  </div>
                  <div className="h-3 bg-white/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white rounded-full" 
                      style={{ width: '40%' }}
                    ></div>
                  </div>
                  <p className="text-sm opacity-90">Saat ini: 40% dari target</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analisis Detail Tab */}
        {activeTab === 'analisis' && (
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">🔍 Analisis Detail Finansial</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Expense Breakdown */}
                <div>
                  <h4 className="font-bold text-lg mb-4 text-gray-900">Detail Pengeluaran</h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Tempat Tinggal', value: data.housing, ratio: analysis.housingRatio },
                      { label: 'Makan & Minum', value: data.food, ratio: (data.food / data.salary) * 100 },
                      { label: 'Transportasi', value: data.transportation, ratio: (data.transportation / data.salary) * 100 },
                      { label: 'Cicilan & Utang', value: data.debt, ratio: analysis.debtRatio }
                    ].map((item, index) => (
                      <div key={index} className="bg-white rounded-xl p-4">
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">{item.label}</span>
                          <span className="font-bold">Rp {item.value.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-600 rounded-full"
                              style={{ width: `${Math.min(item.ratio, 100)}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-medium ${
                            item.ratio > 30 ? 'text-red-600' : 
                            item.ratio > 20 ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {item.ratio.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial Health Indicators */}
                <div>
                  <h4 className="font-bold text-lg mb-4 text-gray-900">Indikator Kesehatan Finansial</h4>
                  <div className="space-y-4">
                    {[
                      {
                        label: 'Rasio Pengeluaran vs Gaji',
                        value: analysis.expensePercentage,
                        target: 70,
                        description: 'Ideal < 70%',
                        good: analysis.expensePercentage < 70
                      },
                      {
                        label: 'Rasio Tempat Tinggal',
                        value: analysis.housingRatio,
                        target: 30,
                        description: 'Ideal < 30%',
                        good: analysis.housingRatio < 30
                      },
                      {
                        label: 'Rasio Cicilan',
                        value: analysis.debtRatio,
                        target: 30,
                        description: 'Maksimal 30%',
                        good: analysis.debtRatio <= 30
                      },
                      {
                        label: 'Tabungan Bulanan',
                        value: analysis.savingsPercentage,
                        target: 20,
                        description: 'Minimal 20%',
                        good: analysis.savingsPercentage >= 20
                      }
                    ].map((indicator, index) => (
                      <div key={index} className="bg-white rounded-xl p-4">
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">{indicator.label}</span>
                          <span className={`font-bold ${
                            indicator.good ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {indicator.value.toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${
                                  indicator.good ? 'bg-green-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${Math.min(indicator.value, 100)}%` }}
                              ></div>
                            </div>
                          </div>
                          <span className="text-sm text-gray-600">{indicator.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Recommendation Box */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-2xl text-white">🤖</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">AI Financial Advisor</h3>
                  <p className="text-gray-600">Rekomendasi personal berdasarkan profil Anda</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6">
                <div className="prose max-w-none">
                  {analysis.aiRecommendation.split('\n').map((line, index) => (
                    <p key={index} className={
                      line.startsWith('💰') || line.startsWith('📈') || line.startsWith('🎯') || 
                      line.startsWith('⚡') || line.startsWith('💡') ? 
                      'font-bold text-lg mb-4 text-gray-900' : 
                      'mb-3 text-gray-700'
                    }>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Investasi Tab */}
        {activeTab === 'investasi' && investmentAdvice && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">📈 Strategi Investasi</h3>
                  <p className="text-gray-600">Rekomendasi berdasarkan profil risiko dan kondisi finansial Anda</p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Profil Risiko</p>
                    <p className={`text-xl font-bold ${
                      investmentAdvice.profile === 'conservative' ? 'text-green-600' :
                      investmentAdvice.profile === 'moderate' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {investmentAdvice.riskLevel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Investment Allocation */}
              <div className="mb-8">
                <h4 className="font-bold text-lg mb-4 text-gray-900">Alokasi Rekomendasi</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="bg-white rounded-xl p-6">
                      <h5 className="font-bold mb-4">Dana yang Bisa Diinvestasikan</h5>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-gray-600">Per Bulan</span>
                            <span className="font-bold text-emerald-600">
                              Rp {investmentAdvice.monthlyAllocation.toLocaleString('id-ID')}
                            </span>
                          </div>
                          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '30%' }}></div>
                          </div>
                          <p className="text-sm text-gray-500 mt-1">30% dari sisa uang</p>
                        </div>
                        
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-gray-600">Dana Darurat Target</span>
                            <span className="font-bold text-blue-600">
                              Rp {investmentAdvice.emergencyFund.toLocaleString('id-ID')}
                            </span>
                          </div>
                          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '40%' }}></div>
                          </div>
                          <p className="text-sm text-gray-500 mt-1">3x pengeluaran bulanan</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl p-6">
                    <h5 className="font-bold mb-4">Roadmap Investasi 12 Bulan</h5>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-blue-600">1-3</span>
                        </div>
                        <div>
                          <p className="font-medium">Fokus Dana Darurat</p>
                          <p className="text-sm text-gray-600">Kumpulkan dana darurat 3 bulan</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                          <span className="text-yellow-600">4-6</span>
                        </div>
                        <div>
                          <p className="font-medium">Investasi Konservatif</p>
                          <p className="text-sm text-gray-600">Deposito & reksadana pasar uang</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <span className="text-green-600">7-12</span>
                        </div>
                        <div>
                          <p className="font-medium">Diversifikasi</p>
                          <p className="text-sm text-gray-600">Campuran saham & obligasi</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Investment Products */}
              <div>
                <h4 className="font-bold text-lg mb-6 text-gray-900">Produk Investasi Rekomendasi</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {investmentAdvice.recommendations.map((product, index) => (
                    <div key={index} className={`bg-white rounded-xl p-6 border ${product.borderColor} hover:shadow-lg transition-all duration-300`}>
                      <div className="flex justify-between items-start mb-4">
                        <h5 className="font-bold text-gray-900">{product.name}</h5>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full">
                          {product.allocation}
                        </span>
                      </div>
                      
                      <div className="space-y-3 mb-4">
                        <div>
                          <p className="text-sm text-gray-600">Return Tahunan</p>
                          <p className="font-bold text-emerald-600">{product.return}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Tingkat Risiko</p>
                          <div className="flex items-center gap-2">
                            <div className={`h-2 rounded-full flex-1 ${
                              product.risk === 'Sangat Rendah' ? 'bg-green-200' :
                              product.risk === 'Rendah' ? 'bg-blue-200' :
                              product.risk === 'Sedang' ? 'bg-yellow-200' : 'bg-red-200'
                            }`}>
                              <div className={`h-full rounded-full ${
                                product.risk === 'Sangat Rendah' ? 'bg-green-500 w-1/4' :
                                product.risk === 'Rendah' ? 'bg-blue-500 w-1/2' :
                                product.risk === 'Sedang' ? 'bg-yellow-500 w-3/4' : 'bg-red-500'
                              }`}></div>
                            </div>
                            <span className={`text-xs font-bold ${
                              product.risk === 'Sangat Rendah' ? 'text-green-600' :
                              product.risk === 'Rendah' ? 'text-blue-600' :
                              product.risk === 'Sedang' ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {product.risk}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Minimal Investasi</p>
                          <p className="font-bold">Rp {product.minAmount.toLocaleString('id-ID')}</p>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-sm text-gray-700 mb-2">{product.description}</p>
                        <p className="text-sm font-medium text-blue-600">💡 {product.recommendation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment Tips */}
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white">
                <h4 className="font-bold text-lg mb-4">💎 Tips Investasi untuk Pemula</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">Mulai Kecil, Konsisten</p>
                    <p className="text-sm opacity-90">Lebih baik investasi rutin Rp 100.000/bulan daripada tunggu uang banyak</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">Diversifikasi</p>
                    <p className="text-sm opacity-90">Jangan taruh semua telur dalam satu keranjang</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">Jangka Panjang</p>
                    <p className="text-sm opacity-90">Investasi saham butuh waktu 5+ tahun untuk hasil optimal</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">Edukasi Diri</p>
                    <p className="text-sm opacity-90">Pelajari sebelum investasi, ikuti kelas online gratis</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Perbandingan Tab */}
        {activeTab === 'perbandingan' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">🏙️ Perbandingan Biaya Hidup Surabaya</h3>
              
              {/* Simple Bar Chart Comparison */}
              <div className="mb-8 bg-white rounded-xl p-6">
                <h4 className="font-bold text-lg mb-4 text-gray-900">Perbandingan Gaji vs Standar Hidup</h4>
                <SimpleBarChart 
                  data={[
                    data.salary,
                    analysis.surabayaCostData.minimal,
                    analysis.surabayaCostData.nyaman,
                    analysis.surabayaCostData.mewah
                  ]}
                  labels={['Gaji Anda', 'Minimal', 'Nyaman', 'Mewah']}
                  colors={['bg-blue-500', 'bg-red-500', 'bg-yellow-500', 'bg-green-500']}
                />
              </div>

              {/* Cost Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-lg mb-4 text-gray-900">Detail Kategori Biaya</h4>
                  <div className="space-y-4">
                    {[
                      { category: 'Kosan 1BR (Pusat Kota)', price: 1500000 },
                      { category: 'Apartemen 1BR (CBD)', price: 3000000 },
                      { category: 'Makan 3x sehari', price: 1800000 },
                      { category: 'Transport (Motor)', price: 500000 },
                      { category: 'Transport (Mobil)', price: 1500000 },
                      { category: 'Listrik & Air', price: 800000 },
                      { category: 'Internet & Hiburan', price: 500000 },
                      { category: 'Kesehatan', price: 300000 }
                    ].map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-white/50 rounded-lg">
                        <span className="text-gray-700">{item.category}</span>
                        <span className="font-bold text-gray-900">Rp {item.price.toLocaleString('id-ID')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-4 text-gray-900">Tips Hemat di Surabaya</h4>
                  <div className="space-y-4">
                    {[
                      {
                        tip: '🏠 Tempat Tinggal',
                        advice: 'Cari di area Kedung Baruk, Karang Pilang, atau Tropodo yang lebih terjangkau'
                      },
                      {
                        tip: '🍽️ Makanan',
                        advice: 'Masak sendiri bisa hemat hingga 50%, belanja di pasar tradisional'
                      },
                      {
                        tip: '🚌 Transportasi',
                        advice: 'Gunakan Suroboyo Bus (Rp 5.000/hari) atau carpool ke kantor'
                      },
                      {
                        tip: '💡 Listrik',
                        advice: 'Ganti ke lampu LED dan matikan AC saat tidak digunakan'
                      },
                      {
                        tip: '🏥 Kesehatan',
                        advice: 'Manfaatkan BPJS dan fasilitas kesehatan pemerintah'
                      },
                      {
                        tip: '🎯 Prioritas',
                        advice: 'Fokus pada pengeluaran yang meningkatkan produktivitas dan kesehatan'
                      }
                    ].map((item, index) => (
                      <div key={index} className="bg-white rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <span className="text-lg">{item.tip.split(' ')[0]}</span>
                          <div>
                            <p className="font-medium text-gray-900">{item.tip}</p>
                            <p className="text-sm text-gray-600 mt-1">{item.advice}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Area Recommendation */}
              <div className="mt-8 p-6 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl text-white">
                <h4 className="font-bold text-lg mb-4">📍 Rekomendasi Area Tinggal</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">🏘️ Ekonomis</p>
                    <p className="text-sm opacity-90">Kedung Baruk, Karang Pilang, Tropodo</p>
                    <p className="text-xs opacity-75 mt-1">Kosan: Rp 800.000-1.200.000</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">🏡 Nyaman</p>
                    <p className="text-sm opacity-90">Rungkut, Sukolilo, Manyar</p>
                    <p className="text-xs opacity-75 mt-1">Apartemen: Rp 2.000.000-3.500.000</p>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <p className="font-bold mb-2">🏙️ Premium</p>
                    <p className="text-sm opacity-90">CBD Surabaya, Pakuwon City, West Coast</p>
                    <p className="text-xs opacity-75 mt-1">Apartemen: Rp 4.000.000-8.000.000+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onReset}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-3"
            >
              <span className="text-xl">↻</span>
              Analisis Data Baru
            </button>
            <button 
              onClick={() => window.location.href = '/consultation'}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-3"
            >
              <span className="text-xl">👨‍💼</span>
              Konsultasi dengan Ahli
            </button>
            <button 
              onClick={() => window.print()}
              className="flex-1 py-4 px-6 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-3"
            >
              <span className="text-xl">📄</span>
              Cetak Laporan
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Laporan ini dibuat oleh <span className="font-bold text-blue-600">SIWALI AI</span> • 
              Data diperbarui {new Date().toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </p>
            <p className="text-gray-500 text-xs mt-2">
              *Hasil analisis ini berdasarkan asumsi dan data umum. Konsultasikan dengan ahli finansial untuk keputusan penting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinancialAnalysisResult;