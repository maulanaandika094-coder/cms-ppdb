import React, { useState } from 'react';
import { 
  Settings2, 
  Save, 
  Info, 
  ShieldCheck, 
  Activity, 
  Map, 
  GraduationCap, 
  Search,
  AlertTriangle,
  RefreshCw,
  LayoutGrid
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import JurusanDKV from '../SiswaPendaftar/JurusanDKV';

const PengaturanKuota = () => {
  const { t } = useLanguage();
  const [config, setConfig] = useState({
    tkj: 144,
    akuntansi: 108,
    atp: 72,
    dkv: 72,
    autoRank: true,
    distanceLimit: '5.0',
    minScore: '75.0'
  });

  const totalQuota = config.tkj + config.akuntansi + config.atp + config.dkv;

  const handleReset = () => {
    if (window.confirm(t('resetDefault') + '?')) {
      alert(t('resetDefault') + ' OK.');
    }
  };

  const handleSave = () => {
    alert(t('simpanPerubahan') + ' OK.');
  };

  const handleBackup = () => {
    alert(t('backupSekarang') + ' OK.');
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-[24px] font-extrabold text-text-main mb-1">{t('pusatKontrolTitle')}</h1>
          <p className="text-text-muted text-[14px]">{t('pusatKontrolDesc')}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-5 py-2.5 bg-bg-card border border-border text-text-muted rounded-xl font-bold text-[14px] hover:bg-bg-soft transition-all active:scale-95 shadow-sm"
          >
            <RefreshCw size={18} /> {t('resetDefault')}
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-[14px] shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all active:scale-95"
          >
            <Save size={18} /> {t('simpanPerubahan')}
          </button>
        </div>
      </div>

      {/* Global Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="bg-bg-card p-6 rounded-[24px] shadow-sm border border-border">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
            <LayoutGrid size={20} />
          </div>
          <span className="text-[13px] font-bold text-text-muted block mb-0.5">{t('totalKapasitas')}</span>
          <span className="text-[24px] font-extrabold text-text-main">{totalQuota} <span className="text-text-muted/30 font-medium">{t('siswa')}</span></span>
        </div>
        <div className="bg-bg-card p-6 rounded-[24px] shadow-sm border border-border">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
            <ShieldCheck size={20} />
          </div>
          <span className="text-[13px] font-bold text-text-muted block mb-0.5">{t('quotaTerpakai')}</span>
          <span className="text-[24px] font-extrabold text-text-main">258 <span className="text-emerald-500 text-sm font-bold ml-1">78%</span></span>
        </div>
        <div className="bg-bg-card p-6 rounded-[24px] shadow-sm border border-border">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4">
            <Activity size={20} />
          </div>
          <span className="text-[13px] font-bold text-text-muted block mb-0.5">{t('sisaKursi')}</span>
          <span className="text-[24px] font-extrabold text-text-main">{totalQuota - 258} <span className="text-text-muted/30 font-medium">{t('siswa')}</span></span>
        </div>
        <div className="bg-bg-card p-6 rounded-[24px] shadow-sm border border-border relative overflow-hidden group hover:border-primary/20 transition-all cursor-pointer">
           <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4">
            <Search size={20} />
          </div>
          <span className="text-[13px] font-bold text-text-muted block mb-0.5">{t('statusPendaftaran')}</span>
          <span className="text-[20px] font-extrabold text-emerald-500 uppercase tracking-tight">{t('activeStatus')}</span>
          <div className="absolute right-[-10px] top-[-10px] w-20 h-20 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all"></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Left Column: Direct Quota Inputs */}
        <div className="col-span-1 space-y-6">
          <div className="bg-bg-card p-8 rounded-[24px] shadow-sm border border-border">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Settings2 size={22} />
              </div>
              <h3 className="text-[18px] font-bold text-text-main">{t('inputKapasitas')}</h3>
            </div>
            
            <div className="space-y-6">
              {[
                { label: t('tkj'), key: 'tkj', color: 'border-blue-500/20 focus:border-blue-500' },
                { label: t('akuntansi'), key: 'akuntansi', color: 'border-purple-500/20 focus:border-purple-500' },
                { label: t('atp'), key: 'atp', color: 'border-emerald-500/20 focus:border-emerald-500' },
                { label: t('multimedia'), key: 'dkv', color: 'border-orange-500/20 focus:border-orange-500' },
                { label: t('tkr'), key: 'tkr', color: 'border-pink-500/20 focus:border-pink-500' },
              ].map((item) => (
                <div key={item.key}>
                  <label className="block text-[13px] font-bold text-text-muted mb-2 ml-1">{item.label}</label>
                  <input 
                    type="number" 
                    value={config[item.key]}
                    onChange={(e) => setConfig({...config, [item.key]: parseInt(e.target.value) || 0})}
                    className={`w-full px-5 py-3.5 bg-bg-soft border-2 ${item.color} rounded-2xl text-[18px] font-extrabold text-text-main focus:bg-bg-card transition-all outline-none`}
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border italic text-[12px] text-text-muted flex items-start gap-2">
               <Info size={14} className="mt-0.5 shrink-0" />
               {t('kuotaChangeDesc')}
            </div>
          </div>
        </div>

        {/* Right Column: Logic & Ranking */}
        <div className="col-span-2 space-y-6 text-left">
          <div className="bg-bg-card p-8 rounded-[24px] shadow-sm border border-border">
            <h3 className="text-[18px] font-bold text-text-main mb-8">{t('konfigRankingTitle')}</h3>
            
            <div className="grid grid-cols-2 gap-6">
              {/* Distance Config */}
              <div className="p-6 rounded-2xl border border-border bg-bg-soft hover:bg-bg-card hover:border-primary/20 transition-all flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                    <Map size={20} />
                  </div>
                  <div className="flex h-6 items-center">
                    <div className="w-10 h-5 bg-primary/20 rounded-full flex items-center px-1">
                      <div className="w-3.5 h-3.5 bg-primary rounded-full ml-auto"></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-text-main text-[15px] mb-1">{t('batasJarakTitle')}</h4>
                  <p className="text-[12px] text-text-muted font-medium">{t('batasJarakDesc')}</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <input 
                    type="text" 
                    value={config.distanceLimit}
                    className="w-20 px-3 py-2 bg-bg-card border border-border rounded-lg text-sm font-bold text-center text-text-main"
                    onChange={(e) => setConfig({...config, distanceLimit: e.target.value})}
                  />
                  <span className="text-sm font-bold text-text-muted">{t('kilometer')}</span>
                </div>
              </div>

              {/* Score Config */}
              <div className="p-6 rounded-2xl border border-border bg-bg-soft hover:bg-bg-card hover:border-primary/20 transition-all flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500">
                    <GraduationCap size={20} />
                  </div>
                  <div className="flex h-6 items-center">
                    <div className="w-10 h-5 bg-primary/20 rounded-full flex items-center px-1">
                      <div className="w-3.5 h-3.5 bg-primary rounded-full ml-auto"></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-text-main text-[15px] mb-1">{t('ambangBatasNilai')}</h4>
                  <p className="text-[12px] text-text-muted font-medium">{t('ambangBatasDesc')}</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <input 
                    type="text" 
                    value={config.minScore}
                    className="w-20 px-3 py-2 bg-bg-card border border-border rounded-lg text-sm font-bold text-center text-text-main"
                    onChange={(e) => setConfig({...config, minScore: e.target.value})}
                  />
                  <span className="text-sm font-bold text-text-muted">{t('skala100')}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                    <RefreshCw size={20} />
                  </div>
                  <div>
                    <h5 className="text-[14px] font-bold text-emerald-500">{t('perankinganRealtime')}</h5>
                    <p className="text-[12px] text-text-muted font-medium">{t('rankingRealtimeDesc')}</p>
                  </div>
                </div>
                <div className="w-12 h-6 bg-emerald-500 rounded-full flex items-center px-1">
                   <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-orange-500/10 p-8 rounded-[24px] border-2 border-orange-500/20 flex items-start gap-4">
             <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-500/20">
                <AlertTriangle size={24} />
             </div>
             <div>
                <h4 className="text-[16px] font-bold text-orange-500 mb-1 text-left">{t('peringatanSistem')}</h4>
                <p className="text-[13px] text-text-muted leading-relaxed font-medium text-left">
                  {t('peringatanKuotaDesc')}
                </p>
                <button 
                  onClick={handleBackup}
                  className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg text-[12px] font-bold hover:bg-orange-600 transition-all flex items-center gap-2"
                >
                   {t('backupSekarang')} <ArrowUpRight size={14} />
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Dummy arrow icon icon for the backup button
const ArrowUpRight = ({ size, ...props }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

export default PengaturanKuota;
