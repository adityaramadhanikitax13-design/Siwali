import React from 'react';

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-300 py-12 px-6 md:px-40">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-blue-600">
            <span className="material-symbols-outlined">security</span>
            <span className="text-lg font-bold">SIWALI Secure</span>
          </div>
          <p className="text-sm text-gray-600">Pembayaran aman terenkripsi. Batal kapan saja.</p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-blue-600">5,000+</span>
            <span className="text-xs text-gray-600 uppercase font-bold">Pengguna Surabaya</span>
          </div>
          <div className="w-px h-10 bg-gray-300"></div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-blue-600">4.8/5</span>
            <span className="text-xs text-gray-600 uppercase font-bold">Rating Layanan</span>
          </div>
        </div>
        <div className="text-xs text-gray-600 text-center md:text-right">
          © 2024 SIWALI. Platform Wawasan Finansial Surabaya.<br />
          <a className="underline hover:text-blue-600" href="#">Syarat & Ketentuan</a> | <a className="underline hover:text-blue-600" href="#">Kebijakan Privasi</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;