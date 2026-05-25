import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, ArrowLeft, ShieldCheck, Mail, CheckCircle2 } from 'lucide-react';
import bgLogo from '../../assets/logo-smk.png';
import loginBg from '../../assets/login-bg.jpg';

const ForgotPassword = ({ onBack }) => {
  const [step, setStep] = useState(1); // 1: Email, 2: New Password, 3: Success
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNextStep = (e) => {
    e.preventDefault();
    
    if (step === 2) {
      if (newPassword !== confirmPassword) {
        alert('Kata sandi tidak cocok!');
        return;
      }
      localStorage.setItem('adminPassword', newPassword);
    }

    setIsLoading(true);
    setTimeout(() => {
      setStep(step + 1);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-sans">
      {/* Background Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[20s] scale-110"
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/95 via-navy/90 to-blue-900/80 backdrop-blur-[4px]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1100px] p-6 flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* Left Side: Branding */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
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
              Keamanan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Akun Anda</span> Adalah Prioritas Kami.
            </h2>
            <p className="text-slate-300 text-lg font-medium leading-relaxed max-w-[500px]">
              Silakan ikuti langkah-langkah untuk memulihkan akses ke dashboard admin Anda secara aman.
            </p>
          </div>
        </motion.div>

        {/* Right Side: Forgot Password Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-[460px] bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-[0_25px_80px_rgba(0,0,0,0.5)] relative"
        >
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 font-bold text-sm">
                  <ArrowLeft size={16} /> Kembali ke Login
                </button>
                <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Lupa Kata Sandi?</h3>
                <p className="text-slate-400 font-medium">Masukkan email atau username terdaftar Anda.</p>
              </div>

              <form onSubmit={handleNextStep} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] ml-1">Username / Email</label>
                  <div className="relative group/input">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-primary transition-colors">
                      <Mail size={20} />
                    </div>
                    <input 
                      type="text" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@smk.sch.id"
                      className="w-full h-[58px] pl-12 pr-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all font-semibold"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-[60px] bg-gradient-to-r from-primary to-blue-600 text-white rounded-2xl font-black text-[15px] flex items-center justify-center gap-3 hover:shadow-[0_15px_30px_rgba(0,100,255,0.3)] transition-all transform hover:-translate-y-1 active:scale-[0.98] disabled:opacity-70"
                >
                  {isLoading ? <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin"></div> : <>LANJUTKAN <ArrowRight size={18} /></>}
                </button>
              </form>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Buat Sandi Baru</h3>
                <p className="text-slate-400 font-medium">Silakan tentukan kata sandi baru yang kuat.</p>
              </div>

              <form onSubmit={handleNextStep} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] ml-1">Kata Sandi Baru</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                      <Lock size={20} />
                    </div>
                    <input 
                      type="password" 
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-[58px] pl-12 pr-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] ml-1">Konfirmasi Sandi</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                      <Lock size={20} />
                    </div>
                    <input 
                      type="password" 
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-[58px] pl-12 pr-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-[60px] bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-black text-[15px] flex items-center justify-center gap-3 hover:shadow-[0_15px_30px_rgba(16,185,129,0.3)] transition-all transform hover:-translate-y-1 active:scale-[0.98] mt-4"
                >
                  {isLoading ? <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin"></div> : <>SIMPAN PERUBAHAN <ArrowRight size={18} /></>}
                </button>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 space-y-8">
              <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} className="text-emerald-500" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Berhasil!</h3>
                <p className="text-slate-400 font-medium">Kata sandi Anda telah berhasil diperbarui.</p>
              </div>
              <button 
                onClick={onBack}
                className="w-full h-[60px] bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black text-[15px] transition-all"
              >
                KEMBALI KE LOGIN
              </button>
            </motion.div>
          )}

          {/* Footer Info */}
          <div className="mt-10 flex flex-col items-center gap-6">
             <div className="flex items-center gap-2 text-slate-500 font-bold text-[11px] uppercase tracking-widest">
                <ShieldCheck size={14} className="text-emerald-500" /> Secure Recovery System
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPassword;
