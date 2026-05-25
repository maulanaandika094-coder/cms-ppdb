import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Smartphone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ProfileSettings = ({ userProfile, setUserProfile }) => {
  const { t } = useLanguage();
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserProfile({ ...userProfile, avatar: reader.result });
        setShowPhotoModal(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const openCamera = () => {
    alert('Membuka Kamera... (Simulasi)');
    setTimeout(() => {
      setUserProfile({
        ...userProfile,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`
      });
      setShowPhotoModal(false);
    }, 1000);
  };

  return (
    <div className="space-y-10">
      <div>
        <h3 className="text-lg font-black text-text-main mb-6">{t('infoPersonal')}</h3>
        
        {/* Avatar Upload */}
        <div className="flex items-center gap-8 mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-[32px] overflow-hidden bg-bg-soft border-2 border-border shadow-md">
              <img src={userProfile.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button 
              onClick={() => setShowPhotoModal(true)}
              className="absolute -bottom-2 -right-2 w-10 h-10 bg-bg-card shadow-xl rounded-full flex items-center justify-center text-text-muted hover:text-primary transition-all border border-border active:scale-90"
            >
              <Camera size={18} />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-bold text-text-main">{t('fotoProfil')}</span>
            <span className="text-[12px] text-text-muted">{t('klikKamera')}</span>
            <div className="flex gap-3 mt-2">
               <button onClick={() => setShowPhotoModal(true)} className="text-[12px] font-bold text-primary hover:underline">{t('gantiFoto')}</button>
               <input 
                 type="file" 
                 ref={fileInputRef} 
                 onChange={handleFileChange} 
                 accept="image/*" 
                 className="hidden" 
               />
               <button 
                onClick={() => setUserProfile({...userProfile, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'})}
                className="text-[12px] font-bold text-rose-500 hover:underline"
               >
                {t('reset')}
               </button>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="full-name" className="text-[12px] font-bold text-text-muted uppercase ml-1">{t('namaLengkap')}</label>
            <input 
              id="full-name"
              name="fullName"
              type="text" 
              value={userProfile.name} 
              onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
              className="w-full px-5 py-4 bg-bg-soft border border-border rounded-2xl text-[14px] font-bold text-text-main focus:bg-bg-card focus:border-primary transition-all outline-none" 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-[12px] font-bold text-text-muted uppercase ml-1">{t('emailInstansi')}</label>
            <input 
              id="email"
              name="email"
              type="email" 
              readOnly 
              value={userProfile.email} 
              className="w-full px-5 py-4 bg-bg-soft border border-border rounded-2xl text-[14px] font-bold text-text-muted outline-none cursor-not-allowed" 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="job-title" className="text-[12px] font-bold text-text-muted uppercase ml-1">{t('jabatan')}</label>
            <input 
              id="job-title"
              name="jobTitle"
              type="text" 
              defaultValue={userProfile.role} 
              className="w-full px-5 py-4 bg-bg-soft border border-border rounded-2xl text-[14px] font-bold text-text-main focus:bg-bg-card focus:border-primary transition-all outline-none" 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="text-[12px] font-bold text-text-muted uppercase ml-1">{t('nomorTelepon')}</label>
            <input 
              id="phone"
              name="phone"
              type="text" 
              readOnly 
              value={userProfile.phone} 
              className="w-full px-5 py-4 bg-bg-soft border border-border rounded-2xl text-[14px] font-bold text-text-muted outline-none cursor-not-allowed" 
            />
          </div>
        </div>
      </div>

      {/* Photo Selection Modal */}
      <AnimatePresence>
        {showPhotoModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPhotoModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[400px] bg-bg-card rounded-[40px] p-8 shadow-2xl z-[101] border border-border"
            >
              <h3 className="text-xl font-black text-text-main mb-2 text-center">Ganti Foto Profil</h3>
              <p className="text-text-muted text-sm mb-8 text-center">Pilih metode untuk memperbarui foto profil Anda.</p>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={openCamera}
                  className="flex flex-col items-center gap-4 p-6 bg-bg-soft rounded-3xl border border-border hover:border-primary/30 hover:bg-bg-card transition-all group"
                >
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Camera size={28} />
                  </div>
                  <span className="text-sm font-bold text-text-main">Ambil Foto</span>
                </button>
                
                <button 
                  onClick={() => fileInputRef.current.click()}
                  className="flex flex-col items-center gap-4 p-6 bg-bg-soft rounded-3xl border border-border hover:border-primary/30 hover:bg-bg-card transition-all group"
                >
                  <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Smartphone size={28} />
                  </div>
                  <span className="text-sm font-bold text-text-main">Dari Galeri</span>
                </button>
              </div>
              
              <button 
                onClick={() => setShowPhotoModal(false)}
                className="w-full mt-8 py-4 text-text-muted font-bold text-sm hover:text-text-main transition-colors"
              >
                Batalkan
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileSettings;
