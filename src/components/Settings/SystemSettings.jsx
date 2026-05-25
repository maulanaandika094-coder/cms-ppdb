import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const SystemSettings = () => {
  const { t, currentLanguage, changeLanguage } = useLanguage();

  return (
    <div className="space-y-10">
      <div>
        <h3 className="text-lg font-black text-text-main mb-6">Konfigurasi Aplikasi</h3>
        <div className="space-y-6">
          
          {/* Language Selection */}
          <div className="flex items-center justify-between p-6 bg-bg-soft rounded-3xl border border-border hover:bg-bg-card transition-all">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
                <Globe size={20} />
              </div>
              <div>
                <p className="text-[14px] font-black text-text-main">{t('bahasaAntarmuka')}</p>
                <p className="text-[12px] text-text-muted font-medium mt-1">{t('pilihBahasa')}</p>
              </div>
            </div>
            <select 
              value={currentLanguage === 'ID' ? 'Bahasa Indonesia' : 'English (US)'}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-bg-card border border-border rounded-xl px-4 py-2.5 text-[13px] font-bold text-text-main outline-none focus:border-primary transition-all cursor-pointer"
            >
              <option>Bahasa Indonesia</option>
              <option>English (US)</option>
            </select>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
