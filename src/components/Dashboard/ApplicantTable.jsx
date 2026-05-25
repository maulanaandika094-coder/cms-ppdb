import React from 'react';
import { Eye, CheckCircle2, PencilLine, Trash2, Clock, XCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ApplicantTable = ({ applicants, onTabChange }) => {
  const { t } = useLanguage();
  
  const rawData = applicants !== null ? applicants : [
    { id: 1, name: 'Andini Putri', school: 'SMPN 1 Pematang', track: t('tkj'), date: '16 Mei 2026', docStatus: 'Lengkap', admissionStatus: 'Lolos' },
    { id: 2, name: 'Budi Hartono', school: 'SMPN 3 Pematang', track: t('akuntansi'), date: '16 Mei 2026', docStatus: 'Belum Lengkap', admissionStatus: 'Proses' },
    { id: 3, name: 'Cahyo Pratama', school: 'SMP Islam Pematang', track: t('atp'), date: '15 Mei 2026', docStatus: 'Lengkap', admissionStatus: 'Lolos' },
    { id: 4, name: 'Dewi Rahayu', school: 'SMPN 2 Pematang', track: t('multimedia'), date: '15 Mei 2026', docStatus: 'Salah', admissionStatus: 'Tidak Lolos' },
    { id: 5, name: 'Eko Saputra', school: 'SMPN 1 Pematang', track: t('tkj'), date: '14 Mei 2026', docStatus: 'Lengkap', admissionStatus: 'Lolos' },
  ];

  // Slice to show up to 5 latest applicants
  const displayData = rawData.slice(0, 5);

  const getDocStatusBadge = (status) => {
    switch (status) {
      case 'Lengkap':
      case 'Approve':
      case 'verified':
        return (
          <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 text-[11px] font-bold border border-emerald-500/20 min-w-[90px]">
            <CheckCircle2 size={12} /> {t('lengkap')}
          </span>
        );
      case 'Belum Lengkap':
      case 'Proses':
      case 'pending':
      case 'waiting':
        return (
          <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-600 text-[11px] font-bold border border-orange-500/20 min-w-[90px]">
            <Clock size={12} /> {t('belumLengkap')}
          </span>
        );
      case 'Salah':
      case 'Perlu Revisi':
        return (
          <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 text-[11px] font-bold border border-rose-500/20 min-w-[90px]">
            <XCircle size={12} /> {t('perluRevisi')}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-600 text-[11px] font-bold border border-orange-500/20 min-w-[90px]">
            <Clock size={12} /> {t('belumLengkap')}
          </span>
        );
    }
  };

  const getAdmissionStatusBadge = (status) => {
    switch (status) {
      case 'Lolos':
        return <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 text-[11px] font-bold border border-blue-500/20 min-w-[90px]">{t('lolos')}</span>;
      case 'Tidak Lolos':
        return <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 text-[11px] font-bold border border-rose-500/20 min-w-[90px]">{t('tidakLolos')}</span>;
      case 'Cadangan':
        return <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-600 text-[11px] font-bold border border-purple-500/20 min-w-[90px]">{t('cadangan')}</span>;
      case 'Proses':
        return <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 text-[11px] font-bold border border-amber-500/20 min-w-[90px]">{t('proses')}</span>;
      default: return <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-slate-500/10 text-slate-600 text-[11px] font-bold border border-slate-500/20 min-w-[90px]">-</span>;
    }
  };

  return (
    <div className="bg-bg-card p-6 rounded-[24px] shadow-sm border border-border">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-[17px] font-black text-text-main tracking-tight">{t('pendaftarTerbaru')}</h3>
          <p className="text-[12px] text-text-muted font-medium">{t('pendaftarTerbaruDesc')}</p>
        </div>
        <button 
          onClick={() => onTabChange && onTabChange('siswa-pendaftar')}
          className="text-[13px] font-bold text-primary hover:underline transition-all active:opacity-70"
        >
          {t('lihatSemua')}
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-3 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('namaLengkap')}</th>
              <th className="text-left py-4 px-3 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('jurusan')}</th>
              <th className="text-center py-4 px-3 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('statusBerkas')}</th>
              <th className="text-center py-4 px-3 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('statusSeleksi')}</th>
              <th className="text-right py-4 px-3 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('aksi')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {displayData.map((item) => (
              <tr key={item.id} className="hover:bg-bg-soft/50 transition-colors group">
                <td className="py-4 px-3">
                  <div className="flex flex-col">
                    <span className="text-[14px] font-black text-text-main group-hover:text-primary transition-colors cursor-pointer">{item.name}</span>
                    <span className="text-[11px] text-text-muted font-medium uppercase tracking-tight">{item.school}</span>
                  </div>
                </td>
                <td className="py-4 px-3">
                  <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-bg-soft text-text-main border border-border">
                    {item.track}
                  </span>
                </td>
                <td className="py-4 px-3 text-center">{getDocStatusBadge(item.docStatus)}</td>
                <td className="py-4 px-3 text-center">{getAdmissionStatusBadge(item.admissionStatus)}</td>
                <td className="py-4 px-3">
                  <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-all transform translate-x-1 group-hover:translate-x-0">
                    <button className="w-10 h-10 flex items-center justify-center bg-bg-card border border-border rounded-xl text-text-muted hover:text-primary hover:border-primary transition-all shadow-sm">
                      <Eye size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplicantTable;
