import React, { useState } from 'react';
import { Key, Smartphone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const SecuritySettings = () => {
  const { t } = useLanguage();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    const storedPassword = localStorage.getItem('adminPassword') || 'admin';

    if (currentPassword !== storedPassword) {
      alert('Kata sandi saat ini salah!');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('Konfirmasi kata sandi baru tidak cocok!');
      return;
    }

    if (newPassword.length < 5) {
      alert('Kata sandi baru terlalu pendek (minimal 5 karakter)!');
      return;
    }

    setIsUpdating(true);
    setTimeout(() => {
      localStorage.setItem('adminPassword', newPassword);
      setIsUpdating(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      alert('Kata sandi Anda telah berhasil diperbarui!');
    }, 1500);
  };

  return (
    <div className="space-y-10">
      <div>
        <h3 className="text-lg font-black text-text-main mb-6">{t('preferensiKeamanan')}</h3>
        <div className="grid grid-cols-1 gap-6">
          
          {/* Update Password Panel */}
          <div className="p-8 bg-bg-soft rounded-[32px] border border-border shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center shadow-inner">
                <Key size={24} />
              </div>
              <div>
                <h4 className="text-[16px] font-black text-text-main leading-tight">{t('gantiSandi')}</h4>
                <p className="text-[12px] text-text-muted font-medium">{t('gantiSandiDesc') || 'Perbarui kata sandi akun Anda secara berkala.'}</p>
              </div>
            </div>
            
            <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
              <div className="space-y-1.5">
                <label htmlFor="current-password" className="text-[11px] font-bold text-text-muted uppercase ml-1">Sandi Saat Ini</label>
                <input 
                  id="current-password"
                  name="currentPassword"
                  type="password" 
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder={t('sandiSekarang')} 
                  className="w-full px-5 py-3.5 bg-bg-card border border-border rounded-2xl text-[14px] font-bold text-text-main focus:border-primary transition-all outline-none" 
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="new-password" className="text-[11px] font-bold text-text-muted uppercase ml-1">Sandi Baru</label>
                <input 
                  id="new-password"
                  name="newPassword"
                  type="password" 
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={t('sandiBaru')} 
                  className="w-full px-5 py-3.5 bg-bg-card border border-border rounded-2xl text-[14px] font-bold text-text-main focus:border-primary transition-all outline-none" 
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="confirm-password" className="text-[11px] font-bold text-text-muted uppercase ml-1">Konfirmasi Sandi Baru</label>
                <input 
                  id="confirm-password"
                  name="confirmPassword"
                  type="password" 
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={t('konfirmasiSandi')} 
                  className="w-full px-5 py-3.5 bg-bg-card border border-border rounded-2xl text-[14px] font-bold text-text-main focus:border-primary transition-all outline-none" 
                />
              </div>
              
              <button 
                type="submit"
                disabled={isUpdating}
                className="w-full py-3.5 bg-primary text-white rounded-2xl text-[14px] font-black hover:bg-blue-700 hover:shadow-lg hover:shadow-primary/20 transition-all mt-4 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isUpdating ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Key size={16} />}
                {isUpdating ? 'Memproses...' : t('updateSandi')}
              </button>
            </form>
          </div>

          {/* 2FA Panel */}
          <div className="flex items-center justify-between p-8 bg-emerald-500/10 rounded-[32px] border border-emerald-500/20">
             <div className="flex gap-5 items-center">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-500 rounded-2xl flex items-center justify-center">
                   <Smartphone size={24} />
                </div>
                <div>
                   <p className="text-[16px] font-black text-text-main">Autentikasi Dua Faktor (2FA)</p>
                   <p className="text-[13px] text-text-muted font-medium mt-1">Tambahkan lapisan keamanan ekstra pada akun Anda.</p>
                </div>
             </div>
             <div className="flex items-center gap-3">
                <span className="text-[12px] font-black text-emerald-500 uppercase tracking-widest">{t('aktif')}</span>
                <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                   <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
