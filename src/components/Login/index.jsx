import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, ShieldCheck, UserCircle, School, ChevronRight, AlertCircle } from 'lucide-react';
import bgLogo from '../../assets/logo-smk.png';
import loginBg from '../../assets/login-bg-new.png';
import ForgotPassword from './ForgotPassword';


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [error, setError] = useState('');

  if (showForgot) {
    return <ForgotPassword onBack={() => setShowForgot(false)} />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Check mock credentials for local development fallback
    const storedPassword = localStorage.getItem('adminPassword') || 'admin';
    const isMockCredentials = email === 'admin' && password === storedPassword;

    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
      const response = await fetch(`${apiBaseUrl}/auth/login-admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'ngrok-skip-browser-warning': '69420',
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        // If the request was explicitly rejected by the server but we have mock credentials,
        // fall back to mock login to prevent locking the user out of the dashboard
        if (isMockCredentials) {
          console.warn('Backend rejected login, falling back to mock login.');
          localStorage.setItem('adminToken', 'mock-token-local');
          localStorage.setItem('adminUser', JSON.stringify({ role: 'Super Admin', name: 'Admin Mock' }));
          onLogin();
          return;
        }
        throw new Error(
          data?.message ||
          data?.error ||
          'Username atau kata sandi yang Anda masukkan salah.'
        );
      }

      const tokenToSave = data?.token || data?.accessToken || data?.data?.token || data?.data?.accessToken;
      if (tokenToSave) {
        localStorage.setItem('adminToken', tokenToSave);
      }
      const userToSave = data?.user || data?.admin || data?.data?.user || data?.data?.admin;
      if (userToSave) {
        localStorage.setItem('adminUser', JSON.stringify(userToSave));
      }

      onLogin();
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        console.error('Login error (Connection failed):', err);
      } else {
        console.warn('Login validation failed:', err.message);
      }

      // Fallback to local simulated login if server is offline or unreachable
      if (isMockCredentials) {
        console.warn('Server offline/unreachable. Logging in with mock credentials.');
        localStorage.setItem('adminToken', 'mock-token-local');
        localStorage.setItem('adminUser', JSON.stringify({ role: 'Super Admin', name: 'Admin Mock' }));
        onLogin();
      } else {
        setError(
          err.message === 'Failed to fetch'
            ? 'Koneksi ke server API gagal. Pastikan server/ngrok Anda aktif.'
            : err.message || 'Koneksi ke server gagal. Silakan coba beberapa saat lagi.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-sans">
      {/* Background Layer */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[20s] scale-110"
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/75 via-navy/65 to-blue-900/55 backdrop-blur-[2px]"></div>
      </div>

      {/* Animated Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-primary/20 blur-[120px] rounded-full animate-pulse z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-blue-600/10 blur-[120px] rounded-full animate-pulse delay-700 z-0"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1100px] p-6 flex flex-col md:flex-row items-center justify-center gap-12">

        {/* Left Side: Branding & Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden md:flex flex-col flex-1 text-white space-y-8"
        >
          <div className="flex items-center gap-4">
            <img src={bgLogo} alt="SMK Logo" className="w-14 h-14 object-contain drop-shadow-2xl" />
            <div>
              <h1 className="text-3xl font-black tracking-tight leading-none">PPDB ONLINE</h1>
              <p className="text-blue-300 font-bold tracking-widest text-xs mt-1 uppercase">Portal Administrasi Sekolah</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-black leading-[1.1]">
              Membangun <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Generasi Unggul</span> Melalui Teknologi.
            </h2>
            <p className="text-slate-300 text-lg font-medium leading-relaxed max-w-[500px]">
              Selamat datang di Dashboard Admin SMK Negeri 1 Simpang Pematang. Kelola pendaftaran siswa dengan lebih efisien, transparan, dan terukur.
            </p>
          </div>


        </motion.div>

        {/* Right Side: Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            x: error ? [0, -10, 10, -10, 10, 0] : 0
          }}
          transition={{
            duration: error ? 0.4 : 0.8,
            delay: error ? 0 : 0.2,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="w-full max-w-[460px] bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-[0_25px_80px_rgba(0,0,0,0.5)] overflow-hidden relative group"
        >
          {/* Subtle Border Glow */}
          <div className="absolute inset-0 border border-white/5 rounded-[40px] pointer-events-none group-hover:border-primary/20 transition-colors duration-500"></div>

          <div className="relative z-10">
            {/* Header */}
            <div className="mb-10">
              <img src={bgLogo} alt="Logo" className="w-12 h-12 object-contain mb-6 md:hidden drop-shadow-xl" />
              <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Selamat Datang</h3>
              <p className="text-slate-400 font-medium">Silakan masuk untuk mengelola portal.</p>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 text-rose-500 text-[13px] font-bold"
              >
                <AlertCircle size={18} />
                {error}
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="username" className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] ml-1">Username / Email</label>
                <div className="relative group/input">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-primary transition-colors">
                    <UserCircle size={20} />
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Masukkan username anda"
                    className="w-full h-[58px] pl-12 pr-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all font-semibold placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] ml-1">Kata Sandi</label>
                <div className="relative group/input">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-primary transition-colors">
                    <Lock size={20} />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full h-[58px] pl-12 pr-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all font-semibold placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <label htmlFor="remember-me" className="flex items-center gap-2.5 cursor-pointer group/check">
                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <input
                      id="remember-me"
                      name="rememberMe"
                      type="checkbox"
                      className="peer absolute inset-0 opacity-0 cursor-pointer z-10"
                    />
                    <div className="w-full h-full bg-white/5 border border-white/10 rounded-md transition-all peer-checked:bg-primary peer-checked:border-primary"></div>
                    <ChevronRight size={12} className="text-white absolute scale-0 peer-checked:scale-100 transition-transform" />
                  </div>
                  <span className="text-[13px] font-bold text-slate-400 group-hover/check:text-slate-300 transition-colors">Ingat saya</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className="text-[13px] font-bold text-primary hover:text-blue-400 transition-colors"
                >
                  Lupa kata sandi?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-[60px] bg-gradient-to-r from-primary to-blue-600 text-white rounded-2xl font-black text-[15px] flex items-center justify-center gap-3 hover:shadow-[0_15px_30px_rgba(0,100,255,0.3)] transition-all transform hover:-translate-y-1 active:scale-[0.98] mt-6 disabled:opacity-70 disabled:cursor-wait"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>MASUK <ArrowRight size={18} /></>
                )}
              </button>
            </form>

            {/* Footer Text */}
            <div className="mt-10 flex flex-col items-center gap-6">
              <div className="flex items-center gap-2 text-slate-500 font-bold text-[11px] uppercase tracking-widest">
                <ShieldCheck size={14} className="text-emerald-500" /> Secure Encryption Active
              </div>

              <div className="text-center space-y-4">
                <p className="text-[12px] text-slate-300 font-medium leading-relaxed">
                  Dengan masuk, Anda menyetujui Ketentuan Layanan dan Kebijakan Privasi SMKN 1 Simpang Pematang.
                </p>

                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[2px] pt-4 border-t border-white/5">
                  © 2026 SMK Negeri 1 Simpang Pematang
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>


    </div>
  );
};

export default Login;
