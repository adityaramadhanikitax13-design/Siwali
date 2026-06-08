import React, { useState, useEffect } from 'react';

// Hero Component untuk Premium Page
function Hero() {
  return (
    <section className="px-6 md:px-40 py-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8-o7TkEOB79TvqmBokvkON8sxn9i77Ijf9jMQ120xHZ3xacLDJGfYp91-_8DN7gxMlnWyHb-Xaq2b42kPrPsRqRfHOdTaE58ew1fRMvMCmLEkOE-WFgbzc8VcbB0Gfe22_jhzdt4CZ7ksCdCgcKxIDj8cgfm35WUN9vrXYRkzhoI1kEiEFLI4853U8Dax284s3PJY2jjR8Bmpy097GKy3x6w-YQN59MYQo5UtIcSm39No44HktA6a8oB_arSZMDIRcc8WCtUdAZOX")'}}></div>
          <div className="relative z-10 flex min-h-[400px] flex-col gap-6 items-center justify-center p-8 md:p-16 text-center">
            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-2">SIWALI Premium Edition</span>
              <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                Optimalkan Perencanaan Finansial Anda di Kota Surabaya
              </h1>
              <p className="text-white/90 text-base md:text-lg font-normal max-w-2xl mx-auto">
                Dapatkan akses eksklusif ke data biaya hidup real-time Surabaya dan konsultasi AI pribadi untuk masa depan finansial yang lebih cerah dan terukur.
              </p>
            </div>
            <div className="flex gap-4">
              <a href="#pricing" className="flex items-center justify-center rounded-lg h-12 px-8 bg-white text-blue-600 text-base font-bold shadow-lg hover:scale-105 transition-transform">
                Lihat Paket
              </a>
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/20 border border-white/30 text-white text-base font-bold hover:bg-white/30 transition-all">
                Pelajari Fitur
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Section Header Component
function SectionHeader() {
  return (
    <section className="px-6 md:px-40 pb-6" id="pricing">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Pilih Paket yang Sesuai Untuk Anda</h2>
        <p className="text-gray-600 mt-2">Investasi terbaik adalah untuk masa depan finansial Anda sendiri.</p>
      </div>
    </section>
  )
}

// Payment Modal Component
function PaymentModal({ isOpen, onClose, packageType, price }) {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('qris');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    // Load Midtrans script
    const script = document.createElement('script');
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
    script.setAttribute('data-client-key', 'SB-Mid-client-YOUR_CLIENT_KEY'); // Ganti dengan client key Anda
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePayment = async () => {
    if (!name || !email) {
      alert('Harap isi nama dan email Anda');
      return;
    }

    setLoading(true);
    
    try {
      // Simulasi API call ke backend untuk membuat transaction
      const transactionData = {
        order_id: `SIWALI-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        gross_amount: price,
        package_type: packageType,
        customer_details: {
          first_name: name,
          email: email,
          phone: '081234567890' // Bisa tambahkan input untuk nomor telepon
        }
      };

      // NOTE: Di production, ini harus panggil backend API Anda
      // Contoh: const response = await fetch('/api/create-transaction', {...})
      
      // Untuk demo, kita akan langsung buka snap popup
      if (window.snap) {
        window.snap.pay('MOCK_TRANSACTION_TOKEN', {
          onSuccess: function(result) {
            alert('Pembayaran berhasil! Akun Anda akan diupgrade dalam beberapa menit.');
            onClose();
            // Redirect ke dashboard atau halaman sukses
            window.location.hash = 'home';
          },
          onPending: function(result) {
            alert('Pembayaran tertunda. Silakan selesaikan pembayaran Anda.');
            onClose();
          },
          onError: function(result) {
            alert('Pembayaran gagal. Silakan coba lagi.');
            setLoading(false);
          },
          onClose: function() {
            setLoading(false);
          }
        });
      } else {
        // Fallback jika snap tidak tersedia
        setTimeout(() => {
          alert('Pembayaran berhasil! (Demo mode)');
          onClose();
          setLoading(false);
        }, 1500);
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Lanjutkan Pembayaran</h2>
            <p className="text-gray-600 text-sm">Paket {packageType}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Package Summary */}
        <div className="mb-6 p-4 bg-blue-50 rounded-xl">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-gray-900">Paket {packageType}</span>
            <span className="font-bold text-blue-600">Rp {price.toLocaleString('id-ID')}</span>
          </div>
          <p className="text-sm text-gray-600">Billing bulanan • Bebas pembatalan kapan saja</p>
        </div>

        {/* Customer Information */}
        <div className="mb-6">
          <h3 className="font-bold mb-4 text-gray-900">Informasi Pelanggan</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Nama Lengkap</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@contoh.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-6">
          <h3 className="font-bold mb-4 text-gray-900">Metode Pembayaran</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input 
                type="radio" 
                name="paymentMethod"
                value="qris"
                checked={paymentMethod === 'qris'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-blue-600"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">QRIS</div>
                <div className="text-sm text-gray-600">Bayar dengan QRIS via GoPay, OVO, Dana, dll</div>
              </div>
              <img src="https://www.midtrans.com/assets/images/payment-methods/qris.svg" alt="QRIS" className="h-8" />
            </label>

            <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input 
                type="radio" 
                name="paymentMethod"
                value="gopay"
                checked={paymentMethod === 'gopay'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-blue-600"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">GoPay</div>
                <div className="text-sm text-gray-600">Bayar dengan GoPay</div>
              </div>
              <img src="https://www.midtrans.com/assets/images/payment-methods/gopay.svg" alt="GoPay" className="h-8" />
            </label>

            <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input 
                type="radio" 
                name="paymentMethod"
                value="bank_transfer"
                checked={paymentMethod === 'bank_transfer'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-blue-600"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">Transfer Bank</div>
                <div className="text-sm text-gray-600">BCA, Mandiri, BNI, BRI, dll</div>
              </div>
              <img src="https://www.midtrans.com/assets/images/payment-methods/bank_transfer.svg" alt="Bank Transfer" className="h-8" />
            </label>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="mb-6">
          <label className="flex items-start gap-3">
            <input type="checkbox" className="mt-1 text-blue-600" />
            <div className="text-sm text-gray-600">
              Saya setuju dengan <a href="#" className="text-blue-600 hover:underline">Syarat & Ketentuan</a> dan <a href="#" className="text-blue-600 hover:underline">Kebijakan Privasi</a> SIWALI.
            </div>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button 
            onClick={handlePayment}
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Memproses...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">lock</span>
                Bayar Rp {price.toLocaleString('id-ID')}
              </>
            )}
          </button>
          
          <button 
            onClick={onClose}
            className="w-full py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Batalkan
          </button>
          
          <p className="text-center text-xs text-gray-500">
            Pembayaran aman dengan Midtrans
            <br />
            <span className="material-symbols-outlined align-middle text-sm">security</span>
            SSL Secure Payment
          </p>
        </div>
      </div>
    </div>
  );
}

// Pricing Card Component
function PricingCard({ title, price, period, features, isPopular, onSubscribe }) {
  return (
    <div className={`flex flex-col gap-6 rounded-xl border border-solid ${isPopular ? 'border-blue-600 shadow-2xl' : 'border-gray-300'} bg-white p-8 transition-all hover:shadow-xl relative`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1">
          <span className="material-symbols-outlined text-sm leading-none">star</span>
          Paling Populer
        </div>
      )}
      
      <div className="flex flex-col gap-2">
        <h3 className={`text-sm font-bold uppercase tracking-widest ${isPopular ? 'text-blue-600' : 'text-gray-600'}`}>
          {title}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-gray-900 text-4xl font-black tracking-[-0.033em]">Rp {price.toLocaleString('id-ID')}</span>
          <span className="text-gray-600 text-base font-medium">/{period}</span>
        </div>
        <p className="text-sm text-gray-600">
          {isPopular ? 'Investasi lengkap untuk kesejahteraan finansial.' : 'Cocok untuk sekedar eksplorasi awal.'}
        </p>
      </div>
      
      <button 
        onClick={onSubscribe}
        className={`flex items-center justify-center rounded-lg h-12 px-4 text-base font-bold transition-colors ${
          isPopular 
            ? 'bg-blue-600 text-white hover:bg-blue-700' 
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}
      >
        {isPopular ? 'Upgrade Sekarang' : 'Mulai Sekarang'}
      </button>
      
      <div className="h-px bg-gray-300 w-full"></div>
      
      <div className="flex flex-col gap-4">
        {features.map((feature, index) => (
          <div key={index} className="text-sm flex gap-3 items-center">
            <span className={`material-symbols-outlined text-xl ${
              isPopular ? 'text-blue-600' : 'text-green-500'
            }`}>
              {isPopular ? 'verified' : 'check_circle'}
            </span>
            <span className={isPopular ? 'text-gray-900 font-semibold' : 'text-gray-900'}>
              {feature}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Pricing Cards Component
function PricingCards() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(0);

  const packages = [
    {
      id: 'free',
      title: 'Akun Gratis',
      price: 0,
      period: 'selamanya',
      features: [
        '5 Token simulasi / bulan',
        'Laporan ringkasan dasar',
        'Akses data umum terbatas',
        'Komunitas SIWALI'
      ],
      isPopular: false
    },
    {
      id: 'premium-monthly',
      title: 'Paket Premium',
      price: 49000,
      period: 'bulan',
      features: [
        'Token tak terbatas',
        'Laporan PDF mendalam (Exportable)',
        'AI Chat Advisor 24/7',
        'Data biaya hidup real-time Surabaya',
        'Prioritas Dukungan Pelanggan'
      ],
      isPopular: true
    },
    {
      id: 'premium-yearly',
      title: 'Paket Tahunan',
      price: 490000, // 10 bulan bayar dapat 12 bulan
      period: 'tahun',
      features: [
        'Semua fitur Premium',
        'Hemat 2 bulan',
        'Analisis prediktif 1 tahun',
        'Konsultasi langsung dengan ahli',
        'Laporan khusus bulanan'
      ],
      isPopular: false
    }
  ];

  const handleSubscribe = (pkg) => {
    if (pkg.price === 0) {
      // Untuk paket gratis, langsung redirect
      alert('Anda telah berlangganan paket gratis!');
      window.location.hash = 'home';
      return;
    }
    
    setSelectedPackage(pkg.title);
    setSelectedPrice(pkg.price);
    setShowPaymentModal(true);
  };

  return (
    <>
      <section className="px-6 md:px-40 py-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <PricingCard
              key={pkg.id}
              title={pkg.title}
              price={pkg.price}
              period={pkg.period}
              features={pkg.features}
              isPopular={pkg.isPopular}
              onSubscribe={() => handleSubscribe(pkg)}
            />
          ))}
        </div>
      </section>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        packageType={selectedPackage}
        price={selectedPrice}
      />
    </>
  );
}

// Comparison Table Component
function ComparisonTable() {
  return (
    <>
      <section className="px-6 md:px-40 pt-16">
        <div className="max-w-[960px] mx-auto">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 border-b border-gray-300 pb-4">Perbandingan Fitur Detail</h3>
        </div>
      </section>

      <section className="px-6 md:px-40 py-8 mb-20">
        <div className="max-w-[960px] mx-auto overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-4 text-sm font-bold text-gray-700 uppercase tracking-wider">Fitur</th>
                <th className="p-4 text-sm font-bold text-gray-700 uppercase tracking-wider text-center">Gratis</th>
                <th className="p-4 text-sm font-bold text-blue-600 uppercase tracking-wider text-center">Premium</th>
                <th className="p-4 text-sm font-bold text-purple-600 uppercase tracking-wider text-center">Tahunan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300">
              <tr className="bg-white">
                <td className="p-4 text-sm font-medium text-gray-900">Batas Simulasi (Token)</td>
                <td className="p-4 text-sm text-center text-gray-700">5 / Bulan</td>
                <td className="p-4 text-sm font-bold text-center text-blue-600">Tanpa Batas</td>
                <td className="p-4 text-sm font-bold text-center text-purple-600">Tanpa Batas</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-4 text-sm font-medium text-gray-900">Analisis Biaya Hidup Surabaya</td>
                <td className="p-4 text-sm text-center text-gray-700">Data 2023 (Lama)</td>
                <td className="p-4 text-sm font-bold text-center text-blue-600">Real-time & Update Mingguan</td>
                <td className="p-4 text-sm font-bold text-center text-purple-600">Real-time & Update Harian</td>
              </tr>
              <tr className="bg-white">
                <td className="p-4 text-sm font-medium text-gray-900">Ekspor Laporan (PDF)</td>
                <td className="p-4 text-sm text-center">
                  <span className="material-symbols-outlined text-gray-400">close</span>
                </td>
                <td className="p-4 text-sm text-center">
                  <span className="material-symbols-outlined text-blue-600 font-bold">check</span>
                </td>
                <td className="p-4 text-sm text-center">
                  <span className="material-symbols-outlined text-purple-600 font-bold">check</span>
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="p-4 text-sm font-medium text-gray-900">AI Advisor (Chatbot)</td>
                <td className="p-4 text-sm text-center text-gray-700">Terbatas (10 chat)</td>
                <td className="p-4 text-sm font-bold text-center text-blue-600">Akses Penuh 24/7</td>
                <td className="p-4 text-sm font-bold text-center text-purple-600">Akses Penuh + Human Expert</td>
              </tr>
              <tr className="bg-white">
                <td className="p-4 text-sm font-medium text-gray-900">Harga</td>
                <td className="p-4 text-sm text-center text-gray-700">Rp 0</td>
                <td className="p-4 text-sm font-bold text-center text-blue-600">Rp 10.000/bulan</td>
                <td className="p-4 text-sm font-bold text-center text-purple-600">Rp 60.000/tahun</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 md:px-40 py-16 bg-gray-50">
        <div className="max-w-[960px] mx-auto">
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-900">Pertanyaan yang Sering Diajukan</h3>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-bold text-lg mb-2 text-gray-900">Bagaimana cara pembayaran?</h4>
              <p className="text-gray-600">Kami mendukung berbagai metode pembayaran melalui Midtrans: QRIS, GoPay, OVO, Dana, transfer bank (BCA, Mandiri, BNI, BRI), dan kartu kredit/debit.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-bold text-lg mb-2 text-gray-900">Apakah bisa berhenti berlangganan kapan saja?</h4>
              <p className="text-gray-600">Ya, Anda bisa membatalkan langganan kapan saja. Pembayaran tidak akan diperpanjang untuk periode berikutnya.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-bold text-lg mb-2 text-gray-900">Bagaimana jika saya tidak puas?</h4>
              <p className="text-gray-600">Kami menawarkan garansi uang kembali 30 hari. Jika tidak puas, kami akan mengembalikan pembayaran Anda sepenuhnya.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-bold text-lg mb-2 text-gray-900">Apakah data saya aman?</h4>
              <p className="text-gray-600">Ya, semua data Anda dienkripsi dan dilindungi. Kami menggunakan sistem keamanan tingkat bank dan tidak membagikan data Anda ke pihak ketiga.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="px-6 md:px-40 py-12">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Pembayaran Aman dengan</h3>
            <div className="flex flex-wrap justify-center items-center gap-8">
              <img src="https://www.midtrans.com/assets/images/payment-methods/midtrans.svg" alt="Midtrans" className="h-10" />
              <img src="https://www.midtrans.com/assets/images/payment-methods/visa.svg" alt="Visa" className="h-8" />
              <img src="https://www.midtrans.com/assets/images/payment-methods/mastercard.svg" alt="Mastercard" className="h-8" />
              <img src="https://www.midtrans.com/assets/images/payment-methods/gopay.svg" alt="GoPay" className="h-8" />
              <img src="https://www.midtrans.com/assets/images/payment-methods/qris.svg" alt="QRIS" className="h-8" />
              <img src="https://www.midtrans.com/assets/images/payment-methods/bca.svg" alt="BCA" className="h-8" />
              <img src="https://www.midtrans.com/assets/images/payment-methods/mandiri.svg" alt="Mandiri" className="h-8" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Testimonial Section
function TestimonialSection() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Software Engineer",
      company: "Tech Company Surabaya",
      content: "SIWALI Premium membantu saya memahami bahwa gaji saya cukup untuk standar hidup di Surabaya. Analisisnya sangat detail!",
      rating: 5
    },
    {
      name: "Sari Wijaya",
      role: "Freelancer",
      company: "Digital Marketer",
      content: "Dengan data real-time Surabaya, saya bisa menentukan rate yang tepat untuk klien. ROI-nya sangat worth it!",
      rating: 5
    },
    {
      name: "Ahmad Fauzi",
      role: "Business Owner",
      company: "UMKM Surabaya",
      content: "Laporan biaya hidup membantu saya mengatur gaji karyawan dengan lebih adil dan kompetitif.",
      rating: 4
    }
  ];

  return (
    <section className="px-6 md:px-40 py-16">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Dipercaya oleh 5,000+ Profesional Surabaya</h2>
          <p className="text-gray-600">Lihat apa kata mereka tentang SIWALI Premium</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span 
                    key={i} 
                    className="material-symbols-outlined text-yellow-500"
                    style={{ fontSize: i < testimonial.rating ? '24px' : '24px', opacity: i < testimonial.rating ? 1 : 0.3 }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-blue-600">person</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role} • {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PremiumPage() {
  return (
    <>
      <Hero />
      <SectionHeader />
      <PricingCards />
      <ComparisonTable />
      <TestimonialSection />
      
      {/* Final CTA */}
      <section className="px-6 md:px-40 py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mulai Investasi Masa Depan Finansial Anda Sekarang</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan komunitas profesional Surabaya yang sudah membuat keputusan finansial lebih cerdas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#pricing" className="flex items-center justify-center rounded-lg h-14 px-8 bg-white text-blue-600 text-base font-bold shadow-lg hover:bg-gray-100 transition-all">
              Lihat Paket Premium
            </a>
            <button className="flex items-center justify-center rounded-lg h-14 px-8 border-2 border-white text-white text-base font-bold hover:bg-white/10 transition-all">
              Konsultasi Gratis
            </button>
          </div>
          <p className="text-sm opacity-75 mt-6">
            ❤️ 30-day money-back guarantee • Cancel anytime • No hidden fees
          </p>
        </div>
      </section>
    </>
  );
}

export default PremiumPage;