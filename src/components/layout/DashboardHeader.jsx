import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, ChevronDown, Menu, User, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Notifications from '../Notifications';

const DashboardHeader = ({ activeTab, onTabChange, onLogout, userProfile, onToggleSidebar }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { t } = useLanguage();

  const getPageTitle = () => {
    if (!activeTab) return "Dashboard";
    if (activeTab.startsWith('siswa-pendaftar')) return "Siswa Pendaftar";
    if (activeTab.startsWith('nilai')) return "Input Nilai";
    switch (activeTab) {
      case 'dashboard': return "Dashboard";
      case 'verifikasi': return "Verifikasi Berkas";
      case 'jalur': return "Jurusan";
      case 'laporan': return "Laporan & Statistik";
      case 'pengumuman': return "Pengumuman";
      case 'pengaturan': return "Pengaturan Kuota";
      case 'settings': return "Pengaturan Akun";
      case 'bantuan': return "Bantuan";
      default: return "Dashboard";
    }
  };

  return (
    <header className="h-[80px] px-[40px] flex items-center justify-between bg-bg-card/85 backdrop-blur-md border-b border-border sticky top-0 z-30 w-full transition-all">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-bg-soft border border-border text-slate-400 hover:bg-bg-card hover:text-primary hover:border-primary/20 transition-all active:scale-90"
          title="Toggle Sidebar"
        >
          <Menu size={20} />
        </button>
        <h2 className="text-[20px] font-bold text-text-main tracking-tight font-sans">
          {getPageTitle()}
        </h2>
      </div>

      <div className="flex items-center gap-6">
        {/* Search & Notif Icons */}
        <div className="flex items-center gap-4 pr-4 border-r border-border">
          {/* Search Box Input */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-slate-400 pointer-events-none" size={16} />
            <input 
              type="text" 
              placeholder="Cari sesuatu..." 
              className="pl-11 pr-5 py-2 w-[240px] rounded-full bg-bg-soft border border-border text-[13px] text-text-main placeholder-slate-400 focus:outline-none focus:border-primary/40 focus:bg-white transition-all shadow-sm"
            />
          </div>

          <div className="relative">
            <button 
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className={`relative w-11 h-11 flex items-center justify-center rounded-full border transition-all active:scale-90 group ${isNotificationsOpen ? 'bg-primary/10 border-primary/20 text-primary shadow-sm' : 'bg-bg-soft border-border text-slate-400 hover:bg-bg-card hover:text-primary hover:border-primary/20'}`}
            >
              <Bell size={18} />
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm">3</span>
            </button>

            <AnimatePresence>
              {isNotificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)}></div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 z-50 origin-top-right"
                  >
                    <Notifications 
                      onClose={() => setIsNotificationsOpen(false)} 
                      onViewAll={() => onTabChange('all-notifications')}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* User Profile */}
        <div className="relative">
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`flex items-center gap-3 px-2 py-1 rounded-full cursor-pointer hover:bg-bg-soft border transition-all group ${isDropdownOpen ? 'bg-bg-soft border-border shadow-sm' : 'border-transparent'}`}
          >
            <div className="relative w-10 h-10">
              <img 
                src={userProfile.avatar} 
                alt={userProfile.name} 
                className="w-full h-full rounded-full object-cover bg-bg-soft border border-border shadow-sm"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-bg-card rounded-full shadow-sm"></div>
            </div>
            <div className="flex flex-col pr-1">
              <span className="text-[13px] font-extrabold text-text-main leading-none">{userProfile.name}</span>
              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mt-1">{userProfile.role}</span>
            </div>
            <ChevronDown size={14} className={`text-slate-400 group-hover:text-primary transition-all ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </div>

          <AnimatePresence>
            {isDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)}></div>
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-56 bg-bg-card rounded-3xl shadow-2xl border border-border py-3 z-50 overflow-hidden"
                >
                  <div className="px-5 py-3 border-b border-border mb-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">{t('akunSaya')}</p>
                  </div>
                  
                  <button 
                    onClick={() => { onTabChange('settings'); setIsDropdownOpen(false); }}
                    className="w-full px-5 py-3 flex items-center gap-3 text-text-main hover:bg-bg-soft transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-bg-soft flex items-center justify-center text-text-muted group-hover:text-primary group-hover:bg-primary/5 transition-all">
                      <User size={18} />
                    </div>
                    <span className="text-[14px] font-bold">{t('profil')}</span>
                  </button>

                  <button 
                    onClick={() => { onTabChange('settings'); setIsDropdownOpen(false); }}
                    className="w-full px-5 py-3 flex items-center gap-3 text-text-main hover:bg-bg-soft transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-bg-soft flex items-center justify-center text-text-muted group-hover:text-primary group-hover:bg-primary/5 transition-all">
                      <SettingsIcon size={18} />
                    </div>
                    <span className="text-[14px] font-bold">{t('pengaturan')}</span>
                  </button>

                  <div className="mx-5 my-2 border-t border-border"></div>

                  <button 
                    onClick={() => { onLogout(); setIsDropdownOpen(false); }}
                    className="w-full px-5 py-3 flex items-center gap-3 text-rose-500 hover:bg-rose-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-all shadow-sm shadow-rose-200/50">
                      <LogOut size={18} />
                    </div>
                    <span className="text-[14px] font-black tracking-tight">{t('keluarAkun')}</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
