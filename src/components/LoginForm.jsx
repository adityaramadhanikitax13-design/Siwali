import React, { useState } from 'react';
import { useNavigate } from './hooks/useNavigate'; // Buat hook ini nanti

function LoginForm({ onClose, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simulasi API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Cek di localStorage (untuk demo)
      const users = JSON.parse(localStorage.getItem('siwali_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        // Simpan session
        localStorage.setItem('siwali_user', JSON.stringify({
          ...user,
          isLoggedIn: true,
          lastLogin: new Date().toISOString()
        }));
        
        // Remember me
        if (rememberMe) {
          localStorage.setItem('siwali_remember', email);
        }
        
        // Redirect ke home
        navigate('#home');
        if (onClose) onClose();
        
        // Show success message
        alert(`Selamat datang kembali, ${user.name}!`);
      } else {
        setError('Email atau password salah');
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    alert('Login dengan Google (Coming Soon)');
    // Implementasi Google OAuth di sini
  };

  return (
    <div className="bg-white rounded-2xl p-8 w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Masuk ke SIWALI</h2>
        <p className="text-gray-600">Kelola keuangan Surabaya dengan lebih baik</p>
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            {error}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-900">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-900">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            required
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="text-blue-600 rounded"
            />
            <span className="text-sm text-gray-700">Ingat saya</span>
          </label>
          <button
            type="button"
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            onClick={() => alert('Fitur reset password akan dikirim ke email Anda')}
          >
            Lupa password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Memproses...
            </>
          ) : (
            'Masuk'
          )}
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Atau masuk dengan</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-3"
        >
          <img 
            src="https://www.google.com/favicon.ico" 
            alt="Google" 
            className="w-5 h-5"
          />
          <span className="font-medium text-gray-700">Google</span>
        </button>

        <div className="text-center text-sm text-gray-600">
          Belum punya akun?{' '}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="text-blue-600 font-semibold hover:text-blue-800 hover:underline"
          >
            Daftar sekarang
          </button>
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Dengan masuk, Anda menyetujui{' '}
          <a href="#" className="text-blue-600 hover:underline">Syarat & Ketentuan</a>{' '}
          dan{' '}
          <a href="#" className="text-blue-600 hover:underline">Kebijakan Privasi</a>{' '}
          SIWALI
        </p>
      </div>
    </div>
  );
}

export default LoginForm;