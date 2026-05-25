import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Bell, 
  Save
} from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import ProfileSettings from './ProfileSettings';
import SystemSettings from './SystemSettings';
import SecuritySettings from './SecuritySettings';
import NotificationSettings from './NotificationSettings';

const Settings = ({ 
  userProfile, 
  setUserProfile 
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Pengaturan berhasil disimpan!');
    }, 1500);
  };

  const tabs = [
    { id: 'profile', label: t('profilSaya'), icon: User },
    { id: 'system', label: t('sistem'), icon: SettingsIcon },
    { id: 'security', label: t('keamanan'), icon: ShieldCheck },
    { id: 'notifications', label: t('notifikasi'), icon: Bell },
  ];

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-[24px] font-extrabold text-text-main mb-1">{t('pengaturanAkunTitle')}</h1>
          <p className="text-text-muted text-[14px]">{t('pengaturanAkunDesc')}</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-[14px] shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-70 disabled:scale-100"
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : <Save size={18} />}
          {isSaving ? t('menyimpan') : t('simpanPerubahan')}
        </button>
      </div>

      <div className="flex gap-8 items-start">
        {/* Settings Sidebar */}
        <div className="w-[280px] bg-bg-card rounded-[24px] p-3 shadow-sm border border-border sticky top-24">
          <div className="flex flex-col gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all relative ${
                  activeTab === tab.id 
                  ? 'text-primary bg-primary/5' 
                  : 'text-text-muted hover:bg-bg-soft hover:text-text-main'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeSettingsTab"
                    className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                  />
                )}
                <tab.icon size={18} className={activeTab === tab.id ? 'text-primary' : 'text-text-muted'} />
                <span className={`text-[14px] ${activeTab === tab.id ? 'font-black' : 'font-bold'}`}>
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-border px-4">
            <h4 className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-4">Informasi Akun</h4>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-bg-soft border-border border">
                <img src={userProfile.avatar} alt="Avatar" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-[12px] font-bold text-text-main truncate">{userProfile.name}</span>
                <span className="text-[10px] font-medium text-text-muted truncate">{userProfile.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-bg-card rounded-[32px] p-10 shadow-sm border border-border"
            >
              {activeTab === 'profile' && (
                <ProfileSettings userProfile={userProfile} setUserProfile={setUserProfile} />
              )}

              {activeTab === 'system' && (
                <SystemSettings />
              )}

              {activeTab === 'security' && (
                <SecuritySettings />
              )}

              {activeTab === 'notifications' && (
                <NotificationSettings />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Settings;
