import React from 'react';
import { TrendingUp, AlertTriangle, CheckCircle, PieChart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const StatsOverview = ({ applicants = [] }) => {
  const { t } = useLanguage();

  const totalCount = applicants.length;
  const verifiedCount = applicants.filter(a => a.docStatus === 'Approve' || a.verificationStatus === 'Verified').length;
  const pendingCount = applicants.filter(a => a.docStatus === 'Proses' || a.docStatus === 'Pending' || a.verificationStatus === 'Pending').length;
  const maxQuota = 1600;
  const remainingQuota = Math.max(0, maxQuota - totalCount);
  const percentFilled = Math.min(100, Math.round((totalCount / maxQuota) * 100)) || 0;

  return (
    <div className="grid grid-cols-4 gap-6 mb-10">
      {/* Total Card */}
      <div className="bg-bg-card p-6 rounded-[28px] flex flex-col justify-between shadow-sm border border-border/80 hover:border-primary/10 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer group active:scale-[0.98]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0 shadow-sm border border-blue-100/30">
            <TrendingUp size={22} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-sans">{t('totalPendaftar')}</span>
            <span className="text-2xl font-black text-text-main mt-0.5 tracking-tight font-sans">
              {totalCount.toLocaleString('id-ID')}
            </span>
          </div>
          {/* Sparkline SVG */}
          <div className="w-[100px] h-[36px] ml-auto flex-shrink-0">
            <svg viewBox="0 0 100 36" fill="none" className="w-full h-full">
              <defs>
                <linearGradient id="blueSpark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 25 C20 30, 40 10, 60 18 C80 26, 90 2, 100 8" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M0 25 C20 30, 40 10, 60 18 C80 26, 90 2, 100 8 L100 36 L0 36 Z" fill="url(#blueSpark)" />
            </svg>
          </div>
        </div>
        <div className="mt-5 text-[11px] text-slate-500 font-bold font-sans">
          {percentFilled}% {t('dariKuotaTotal')} <span className="text-text-main font-black">({maxQuota.toLocaleString('id-ID')})</span>
        </div>
      </div>

      {/* Verified Card */}
      <div className="bg-bg-card p-6 rounded-[28px] flex flex-col justify-between shadow-sm border border-border/80 hover:border-emerald-500/10 hover:shadow-xl hover:shadow-emerald-500/5 transition-all cursor-pointer group active:scale-[0.98]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0 shadow-sm border border-emerald-100/30">
            <CheckCircle size={22} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-sans">{t('terverifikasi')}</span>
            <span className="text-2xl font-black text-text-main mt-0.5 tracking-tight font-sans">
              {verifiedCount.toLocaleString('id-ID')}
            </span>
          </div>
          {/* Sparkline SVG */}
          <div className="w-[100px] h-[36px] ml-auto flex-shrink-0">
            <svg viewBox="0 0 100 36" fill="none" className="w-full h-full">
              <defs>
                <linearGradient id="greenSpark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 25 C20 15, 40 28, 60 12 C80 8, 90 30, 100 15" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M0 25 C20 15, 40 28, 60 12 C80 8, 90 30, 100 15 L100 36 L0 36 Z" fill="url(#greenSpark)" />
            </svg>
          </div>
        </div>
        <div className="mt-5 text-[11px] text-slate-500 font-bold font-sans">
          {t('siswaBaru') || 'Siswa Baru'}
        </div>
      </div>

      {/* Pending Card */}
      <div className="bg-bg-card p-6 rounded-[28px] flex flex-col justify-between shadow-sm border border-border/80 hover:border-orange-500/10 hover:shadow-xl hover:shadow-orange-500/5 transition-all cursor-pointer group active:scale-[0.98]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0 shadow-sm border border-orange-100/30">
            <AlertTriangle size={22} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-sans">{t('menunggu')}</span>
            <span className="text-2xl font-black text-text-main mt-0.5 tracking-tight font-sans">
              {pendingCount.toLocaleString('id-ID')}
            </span>
          </div>
        </div>
        <div className="mt-4 flex-shrink-0">
          <span className="inline-flex items-center text-[10px] text-orange-600 font-extrabold px-3 py-1.5 bg-orange-100/50 rounded-xl font-sans tracking-wide uppercase">
            {t('perluTinjauan') || 'Perlu Tinjauan Segera'}
          </span>
        </div>
      </div>

      {/* Quota Card */}
      <div className="bg-bg-card p-6 rounded-[28px] flex flex-col justify-between shadow-sm border border-border/80 hover:border-purple-500/10 hover:shadow-xl hover:shadow-purple-500/5 transition-all cursor-pointer group active:scale-[0.98]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0 shadow-sm border border-purple-100/30">
            <PieChart size={22} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-sans">{t('sisaKuota')}</span>
            <span className="text-2xl font-black text-text-main mt-0.5 tracking-tight font-sans">
              {remainingQuota.toLocaleString('id-ID')}
            </span>
          </div>
        </div>
        
        <div className="mt-3 flex flex-col gap-1.5 w-full">
          <span className="text-[10px] text-slate-400 font-extrabold tracking-wider font-sans uppercase">
            {t('dataKompetensi') || 'Data Kompetensi'}
          </span>
          <div className="flex gap-1.5 w-full">
            <div className="h-1.5 flex-1 rounded-full bg-purple-500 shadow-sm"></div>
            <div className="h-1.5 flex-1 rounded-full bg-indigo-500 shadow-sm"></div>
            <div className="h-1.5 flex-1 rounded-full bg-sky-400 shadow-sm"></div>
            <div className="h-1.5 flex-1 rounded-full bg-slate-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
