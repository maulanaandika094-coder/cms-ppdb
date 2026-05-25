import React, { useState, useRef } from 'react';
import { 
  GitBranch, 
  Users, 
  Monitor, 
  BookOpen, 
  Leaf, 
  Video, 
  Settings2, 
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  Clock
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Jurusan = () => {
  const { t } = useLanguage();
  const reqRef = useRef(null);
  const [tracksData, setTracksData] = useState([
    { 
      id: 'tkj', 
      name: t('tkj'), 
      desc: t('descTKJ'),
      quota: 144, 
      filled: 120, 
      color: 'bg-blue-500', 
      bg: 'bg-blue-50',
      icon: Monitor,
      status: 'Open'
    },
    { 
      id: 'akuntansi', 
      name: t('akuntansi'), 
      desc: t('descAkuntansi'),
      quota: 108, 
      filled: 100, 
      color: 'bg-purple-500', 
      bg: 'bg-purple-50',
      icon: BookOpen,
      status: 'Limited'
    },
    { 
      id: 'atp', 
      name: t('atp'), 
      desc: t('descATP'),
      quota: 72, 
      filled: 30, 
      color: 'bg-emerald-500', 
      bg: 'bg-emerald-50',
      icon: Leaf,
      status: 'Open'
    },
    { 
      id: 'dkv', 
      name: t('multimedia'), 
      desc: t('descMultimedia'),
      quota: 72, 
      filled: 68, 
      color: 'bg-orange-500', 
      bg: 'bg-orange-50',
      icon: Video,
      status: 'Limited'
    },
    {
      id: 'tkr', 
      name: t('tkr'), 
      desc: t('descTKR'),
      quota: 144, 
      filled: 120, 
      color: 'bg-blue-500', 
      bg: 'bg-blue-50',
      icon: Monitor,
      status: 'Open'
    }
  ]);

  const handleEditQuota = (id, name, currentQuota) => {
    const newQuota = prompt(`${t('ubahKuota')} ${name}:`, currentQuota);
    if (newQuota !== null && !isNaN(newQuota)) {
      setTracksData(prev => prev.map(track => 
        track.id === id ? { ...track, quota: parseInt(newQuota) } : track
      ));
      alert(`${t('ubahKuota')} ${name} -> ${newQuota}.`);
    }
  };

  const handleGlobalConfig = () => {
    alert(t('konfigurasiGlobal'));
  };

  const scrollToRequirements = () => {
    reqRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const requirements = [
    { 
      title: t('persyaratanUmum'), 
      items: [
        { label: t('ijazah'), desc: 'Foto/Scan ijazah asli atau SKL dengan stempel basah yang terlihat jelas.' },
        { label: t('akta'), desc: 'Scan akta kelahiran asli untuk validasi tanggal lahir dan nama orang tua.' },
        { label: t('kk'), desc: 'Scan KK asli yang diterbitkan minimal 1 tahun sebelum pendaftaran.' },
        { label: t('fotoProfil'), desc: 'Foto terbaru dengan latar belakang merah, pakaian rapi dan sopan.' }
      ] 
    },
    { 
      title: t('khususTKJ'), 
      items: [
        { label: 'Min. Logika & MTK', desc: 'Nilai rata-rata Matematika minimal 80 untuk menunjang logika pemrograman.' },
        { label: 'Tidak Buta Warna', desc: 'Penting untuk pengenalan warna kabel jaringan (crimping RJ45).' }
      ] 
    },
    { 
      title: t('khususAkuntansi'), 
      items: [
        { label: 'Ketelitian Tinggi', desc: 'Lulus tes kemampuan dasar hitung dagang dan ketelitian angka.' },
        { label: 'Rapor Ekonomi/MTK', desc: 'Nilai mata pelajaran terkait minimal 75 pada semester terakhir.' }
      ] 
    },
    { 
      title: t('khususDKV'), 
      items: [
        { label: 'Portofolio Karya', desc: 'Opsional: Melampirkan contoh desain, foto, atau video buatan sendiri.' },
        { label: 'Min. Spek Laptop', desc: 'Siswa disarankan memiliki laptop dengan spesifikasi standar desain grafis.' }
      ] 
    },
    {
      title: t('khususTKR'),
      items: [
        { label: 'Min. Logika & MTK', desc: 'Nilai rata-rata Matematika minimal 80 untuk menunjang logika pemrograman.' },
        { label: 'Tidak Buta Warna', desc: 'Penting untuk pengenalan warna kabel jaringan (crimping RJ45).' }
      ] 
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-[24px] font-extrabold text-text-main mb-1">{t('jalurMasukTitle')}</h1>
          <p className="text-text-muted text-[14px]">{t('jalurMasukDesc')}</p>
        </div>
        <button 
          onClick={handleGlobalConfig}
          className="flex items-center gap-2 px-5 py-2.5 bg-bg-card border border-border text-text-main rounded-xl font-bold text-[14px] hover:bg-bg-soft transition-all shadow-sm active:scale-95"
        >
          <Settings2 size={18} /> {t('konfigurasiGlobal')}
        </button>
      </div>

      {/* Track Cards Grid */}
      <div className="grid grid-cols-2 gap-6 mb-10">
        {tracksData.map((track) => (
          <div key={track.id} className="bg-bg-card rounded-[24px] p-8 shadow-sm border border-border hover:border-primary/20 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <track.icon size={28} />
              </div>
              <span className={`px-3 py-1.5 rounded-full text-[12px] font-bold ${
                track.status === 'Open' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'
              }`}>
                {track.status === 'Open' ? t('pendaftaranDibuka') : t('kuotaHampirPenuh')}
              </span>
            </div>

            <h3 className="text-[18px] font-extrabold text-text-main mb-2 tracking-tight">{track.name}</h3>
            <p className="text-text-muted text-[14px] mb-6 leading-relaxed">{track.desc}</p>

            <div className="space-y-4">
              <div className="flex justify-between items-end mb-1">
                <span className="text-[13px] font-bold text-text-muted uppercase">{t('progressKuota')}</span>
                <span className="text-[14px] font-extrabold text-text-main">{track.filled} / {track.quota} <span className="text-text-muted/50 font-medium">{t('siswa')}</span></span>
              </div>
              <div className="w-full h-3 bg-bg-soft rounded-full overflow-hidden">
                <div 
                  className={`h-full ${track.color} transition-all duration-700 ease-out`} 
                  style={{ width: `${Math.min((track.filled / track.quota) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-[12px] text-text-muted font-medium">
                <span>{track.quota - track.filled > 0 ? `${t('tersisa')} ${track.quota - track.filled} ${t('kursi')}` : t('kuotaPenuh')}</span>
                <span>{Math.round((track.filled / track.quota) * 100)}% {t('terisi')}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
              <button 
                onClick={scrollToRequirements}
                className="text-[14px] font-bold text-primary hover:underline flex items-center gap-1 active:opacity-70 transition-opacity"
              >
                {t('lihatPersyaratan')} <ChevronRight size={16} />
              </button>
              <button 
                onClick={() => handleEditQuota(track.id, track.name, track.quota)}
                className="px-4 py-2 bg-bg-soft text-text-main rounded-lg text-[13px] font-bold hover:bg-border transition-all border border-border active:scale-95"
              >
                {t('ubahKuota')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Requirements Section */}
      <div ref={reqRef} className="bg-bg-card rounded-[24px] p-8 shadow-sm border border-border scroll-mt-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <ShieldCheck size={22} />
          </div>
          <h3 className="text-[18px] font-bold text-text-main">{t('ringkasanPersyaratan')}</h3>
        </div>

        <div className="grid grid-cols-4 gap-8">
          {requirements.map((req, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-[14px] font-extrabold text-text-main flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                {req.title}
              </h4>
              <ul className="space-y-3">
                {req.items.map((item, i) => (
                  <li key={i} className="group relative flex items-start gap-2 text-[13px] text-text-muted leading-snug font-medium cursor-help">
                    <div className="mt-0.5 text-text-muted/30 min-w-[14px] group-hover:text-primary transition-colors cursor-pointer">
                      <ChevronRight size={14} />
                    </div>
                    <span className="group-hover:text-text-main transition-colors">{item.label}</span>
                    
                    {/* Floating Tooltip */}
                    <div className="absolute left-0 top-full mt-2 w-64 p-3 bg-bg-soft text-text-main text-[11px] rounded-xl shadow-xl border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 leading-relaxed scale-95 group-hover:scale-100">
                      <div className="flex items-center gap-1.5 mb-1.5 text-primary text-[10px] font-bold uppercase tracking-wider">
                         <AlertCircle size={12} /> {t('penjelasanTooltip')}
                      </div>
                      <span className="text-text-muted">{item.desc}</span>
                      <div className="absolute -top-1 left-3 w-2 h-2 bg-bg-soft border-t border-l border-border rotate-45"></div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 p-5 bg-blue-500/10 rounded-2xl border border-blue-500/20 flex items-start gap-4">
          <AlertCircle className="text-blue-500 mt-1" size={20} />
          <div>
            <h5 className="text-[14px] font-bold text-blue-500 mb-1">{t('catatanPenting')}</h5>
            <p className="text-[13px] text-text-muted leading-relaxed font-medium">
              {t('formatDokumenDesc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jurusan;
