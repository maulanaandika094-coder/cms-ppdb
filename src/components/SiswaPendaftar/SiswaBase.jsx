import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Eye,
  Edit2,
  Trash2,
  FileDown,
  X,
  User,
  Save,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import SiswaViewModal from './SiswaViewModal';
import SiswaEditModal from './SiswaEditModal';

const SiswaBase = ({ derivedTrack = 'Semua Jalur', applicants, setApplicants }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, derivedTrack]);

  // Modal States
  const [viewStudent, setViewStudent] = useState(null);
  const [editStudent, setEditStudent] = useState(null);

  // Map track names for display
  const trackMap = {
    'TKJ': t('tkj'),
    'Akuntansi': t('akuntansi'),
    'ATP': t('atp'),
    'DKV': t('dkv'),
    'TKR': t('tkr'),
    'Semua Jalur': t('semuaJalur')
  };

  const statusMap = {
    'Verified': t('terverifikasiStatus'),
    'Pending': t('menungguStatus'),
    'Rejected': t('ditolakStatus'),
    'Semua Status': t('semuaStatus')
  };

  // Filtering Logic
  const filteredApplicants = applicants.filter((item) => {
    const s = searchTerm.toLowerCase();
    
    // Check if status synonyms are used
    const isSearchingLolos = s === 'lulus' || s === 'lolos';
    const isSearchingGagal = s === 'tolak' || s === 'tidak lolos' || s === 'gagal';
    const isSearchingLengkap = s === 'lengkap' || s === 'valid';
    
    const matchesSearch = 
      item.name.toLowerCase().includes(s) || 
      item.nisn.includes(s) ||
      (item.no_daftar && item.no_daftar.toLowerCase().includes(s)) ||
      item.id.toString().toLowerCase().includes(s) ||
      (isSearchingLolos && item.admissionStatus === 'Lolos') ||
      (isSearchingGagal && item.admissionStatus === 'Tidak Lolos') ||
      (isSearchingLengkap && item.docStatus === 'Lengkap') ||
      item.docStatus.toLowerCase().includes(s) ||
      item.admissionStatus.toLowerCase().includes(s);

    const matchesTrack = derivedTrack === 'Semua Jalur' || item.track === derivedTrack;
    
    const docStatusFilterVal = 
      item.docStatus === 'Approve' ? 'TERVERIFIKASI' :
      (item.docStatus === 'Proses' || item.docStatus === 'Pending') ? 'BELUM VERIFIKASI' :
      item.docStatus === 'Perlu Revisi' ? 'REVISI' :
      (item.docStatus === 'Reject / Tolak' || item.docStatus === 'Salah') ? 'DITOLAK' : item.docStatus;

    const matchesStatus = statusFilter === 'Semua Status' || 
                         docStatusFilterVal === statusFilter || 
                         item.admissionStatus === statusFilter;
    
    return matchesSearch && matchesTrack && matchesStatus;
  });

  const totalPages = Math.ceil(filteredApplicants.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedApplicants = filteredApplicants.slice(startIndex, startIndex + itemsPerPage);

  const handleView = (item) => {
    setViewStudent(item);
  };

  const updateApplicantStatus = (id, field, value) => {
    setApplicants(prev => prev.map(app => 
      app.id === id ? { ...app, [field]: value } : app
    ));
  };



  const renderDocBadge = (status, item = null) => {
    const colors = {
      'TERVERIFIKASI': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      'Approve': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      'BELUM VERIFIKASI': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'Proses': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'REVISI': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      'Perlu Revisi': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      'DITOLAK': 'bg-rose-500/10 text-rose-600 border-rose-500/20',
      'Reject / Tolak': 'bg-rose-500/10 text-rose-600 border-rose-500/20',
      'Salah': 'bg-rose-500/10 text-rose-600 border-rose-500/20'
    };

    const allRemarks = item?.docRemarks ? Object.entries(item.docRemarks)
      .filter(([_, note]) => note && note.trim() !== '')
      .map(([key, note]) => `${key}: ${note}`)
      .join('\n') : null;

    return (
      <div className="flex flex-col items-center gap-1.5 relative group/tooltip">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-bold border transition-transform hover:scale-105 cursor-help ${colors[status] || 'bg-bg-soft text-text-muted border-border'}`}>
          {(status === 'TERVERIFIKASI' || status === 'Approve') && <CheckCircle2 size={13} />}
          {(status === 'BELUM VERIFIKASI' || status === 'Proses' || status === 'Pending') && <Clock size={13} />}
          {(status === 'REVISI' || status === 'Perlu Revisi') && <Clock size={13} className="text-orange-500" />}
          {(status === 'DITOLAK' || status === 'Reject / Tolak' || status === 'Salah') && <XCircle size={13} />}
          <span>
            {status === 'Approve' ? 'TERVERIFIKASI' :
             (status === 'Proses' || status === 'Pending') ? 'BELUM VERIFIKASI' :
             status === 'Perlu Revisi' ? 'REVISI' :
             (status === 'Reject / Tolak' || status === 'Salah') ? 'DITOLAK' : status}
          </span>
        </span>
        
        {/* Premium Correction Tooltip */}
        {allRemarks && (status === 'Perlu Revisi' || status === 'Reject / Tolak' || status === 'Salah') && (
           <div className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-64 p-4 bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] opacity-0 group-hover/tooltip:opacity-100 translate-y-2 group-hover/tooltip:translate-y-0 transition-all duration-300 pointer-events-none z-[100]">
               <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
                  <div className="w-6 h-6 bg-rose-500/20 text-rose-400 rounded-lg flex items-center justify-center">
                    <AlertCircle size={14} />
                  </div>
                  <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Detail Koreksi</span>
               </div>
               
               <div className="space-y-3 max-h-[200px] overflow-y-auto custom-scrollbar pr-1">
                  {Object.entries(item.docRemarks).filter(([_, note]) => note && note.trim() !== '').map(([key, note]) => (
                    <div key={key} className="relative pl-3 border-l-2 border-primary/50">
                       <span className="text-[10px] font-black text-blue-400 uppercase tracking-wider block mb-0.5">{key}</span>
                       <p className="text-[12px] text-white/90 font-medium leading-relaxed italic leading-snug">"{note}"</p>
                    </div>
                  ))}
               </div>
               
               {/* Decorative Arrow */}
               <div className="absolute top-full left-1/2 -translate-x-1/2 border-[8px] border-transparent border-t-slate-900/95"></div>
           </div>
        )}
      </div>
    );
  };

  const renderAdmissionBadge = (status) => {
    const colors = {
      'Lolos': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'Tidak Lolos': 'bg-rose-500/10 text-rose-600 border-rose-500/20',
      'Cadangan': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      'Proses': 'bg-amber-500/10 text-amber-600 border-amber-500/20'
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-bold border ${colors[status] || 'bg-bg-soft text-text-muted border-border'}`}>
        {t(status.toLowerCase().replace(' ', '')) || status}
      </span>
    );
  };

  const handleEdit = (item) => {
    setEditStudent({ ...item });
  };

  const handleSaveEdit = () => {
    setApplicants(prev => prev.map(app => 
      app.id === editStudent.id ? editStudent : app
    ));
    setEditStudent(null);
  };

  const handleDelete = (id, name) => {
    const confirmDelete = window.confirm(`Apakah Anda yakin ingin menghapus data ${name}? Tindakan ini tidak dapat dibatalkan.`);
    if (confirmDelete) {
      setApplicants(prev => prev.filter(app => app.id !== id));
    }
  };

  const handleExportData = () => {
    if (filteredApplicants.length === 0) {
      alert('Tidak ada data untuk diekspor.');
      return;
    }

    // Define CSV headers
    const headers = ['ID Pendaftar', 'Nama Lengkap', 'NISN', 'Jurusan', 'Asal Sekolah', 'Status Berkas', 'Status Seleksi', 'Tanggal Daftar'];
    
    // Map data to CSV rows
    const csvRows = filteredApplicants.map(item => [
      item.id,
      item.name,
      item.nisn,
      item.track,
      item.school,
      item.docStatus,
      item.admissionStatus,
      item.date
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...csvRows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const fileName = `Data_Pendaftar_${derivedTrack.replace(/\s+/g, '_')}_${new Date().toLocaleDateString().replace(/\//g, '-')}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header Area */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-[24px] font-extrabold text-text-main mb-1">
            {derivedTrack === 'Semua Jalur' ? t('manajemenSiswaTitle') : `Pendaftar Jurusan ${derivedTrack}`}
          </h1>
          <p className="text-text-muted text-[14px]">
            {derivedTrack === 'Semua Jalur' ? t('manajemenSiswaDesc') : `Kelola seluruh siswa yang mendaftar pada Jurusan ${derivedTrack}.`}
          </p>
        </div>
        <button 
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold text-[14px] shadow-lg shadow-primary/20 hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all outline-none active:scale-95"
          onClick={handleExportData}
        >
          <FileDown size={18} /> {t('exportData')}
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex justify-between items-center bg-bg-card p-4 px-6 rounded-[18px] mb-6 shadow-sm border border-border">
        <div className="flex items-center gap-3 bg-bg-soft border border-border px-4 py-2.5 rounded-xl w-[400px] focus-within:border-primary transition-all">
          <Search size={18} className="text-text-muted" />
          <input 
            type="text" 
            placeholder={t('cariNamaNISN')} 
            className="border-none bg-transparent outline-none w-full text-[14px] text-text-main placeholder:text-text-muted/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            className="px-4 py-2.5 bg-bg-soft border border-border rounded-xl text-[14px] text-text-main outline-none cursor-pointer hover:border-primary transition-all font-bold"
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="Semua Status">{t('semuaStatus')}</option>
            <option value="TERVERIFIKASI">{t('terverifikasiStatus')}</option>
            <option value="BELUM VERIFIKASI">{t('menungguStatus')}</option>
            <option value="REVISI">{t('revisiStatus') || 'REVISI'}</option>
            <option value="DITOLAK">{t('ditolakStatus')}</option>
          </select>
          
          <button className="p-2.5 bg-bg-soft border border-border rounded-xl text-text-muted hover:text-primary hover:bg-primary/5 hover:border-primary transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-bg-card rounded-[20px] shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border bg-bg-soft/50 whitespace-nowrap">
                <th className="text-center py-4 px-4 text-[13px] font-extrabold text-text-muted uppercase tracking-wider w-14">ID</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[120px]">No. Daftar</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[150px]">Email</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[180px]">Nama Lengkap</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[100px]">Jurusan</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[120px]">No. HP</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[110px]">NISN</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[160px]">Asal Sekolah</th>
                <th className="text-center py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider w-24">Akreditasi</th>
                <th className="text-left py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[180px]">Alamat</th>
                <th className="text-center py-4 px-2 text-[13px] font-extrabold text-text-muted uppercase tracking-wider min-w-[150px]">Status Berkas</th>
                <th className="text-right py-4 px-4 text-[13px] font-extrabold text-text-muted uppercase tracking-wider w-16">{t('aksi')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginatedApplicants.length > 0 ? (
                paginatedApplicants.map((item) => (
                  <tr key={item.id} className="hover:bg-bg-soft/75 transition-colors group whitespace-nowrap">
                    <td className="py-4 px-4 text-center font-bold text-slate-400 text-[13px]">{item.id}</td>
                    <td className="py-4 px-2 font-bold text-primary text-[13px]">{item.no_daftar || '-'}</td>
                    <td className="py-4 px-2 text-text-muted text-[13px] font-medium truncate max-w-[150px]" title={item.email}>{item.email || '-'}</td>
                    <td className="py-4 px-2 font-black text-text-main text-[14px] truncate max-w-[180px]" title={item.name}>{item.name}</td>
                    <td className="py-4 px-2">
                       <span className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-bg-soft text-text-main border border-border">
                        {trackMap[item.track] || item.track}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-text-muted text-[13px] font-semibold">{item.no_hp || '-'}</td>
                    <td className="py-4 px-2 text-text-muted text-[13px] font-semibold">{item.nisn}</td>
                    <td className="py-4 px-2 text-text-muted text-[13px] font-medium truncate max-w-[160px]" title={item.school}>{item.school}</td>
                    <td className="py-4 px-2 text-center text-text-muted text-[13px] font-bold">{item.akreditasi_sekolah || '-'}</td>
                    <td className="py-4 px-2 text-text-muted text-[13px] font-medium truncate max-w-[180px]" title={item.alamat}>{item.alamat}</td>
                    <td className="py-4 px-2 text-center">{renderDocBadge(item.docStatus, item)}</td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleView(item)}
                          className="w-10 h-10 flex items-center justify-center rounded-xl border border-border bg-bg-card text-text-muted hover:text-primary hover:bg-primary/5 hover:border-primary transition-all shadow-sm group-hover:scale-105"
                          title="Lihat Detail"
                        >
                          <Eye size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="12" className="text-center py-16 text-text-muted font-medium">
                    {t('noMatchingData')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-6 py-6 border-t border-border bg-bg-card flex justify-between items-center">
          <span className="text-[14px] text-text-muted font-medium">
            {t('menampilkan')} <b className="text-text-main">{paginatedApplicants.length}</b> {t('dari')} <b className="text-text-main">{filteredApplicants.length}</b> {t('pendaftar')}
          </span>
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-all ${
                  currentPage === 1 
                    ? 'border-border text-text-muted/30 cursor-not-allowed bg-bg-soft' 
                    : 'border-border text-text-main hover:border-primary hover:text-primary bg-bg-card'
                }`}
              >
                <ChevronLeft size={18} />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg border font-bold text-[14px] transition-all ${
                    currentPage === pageNum
                      ? 'border-primary bg-primary text-white'
                      : 'border-border text-text-main hover:border-primary hover:text-primary bg-bg-card'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-all ${
                  currentPage === totalPages 
                    ? 'border-border text-text-muted/30 cursor-not-allowed bg-bg-soft' 
                    : 'border-border text-text-main hover:border-primary hover:text-primary bg-bg-card'
                }`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {viewStudent && (
          <SiswaViewModal
            viewStudent={viewStudent}
            setViewStudent={setViewStudent}
            t={t}
            renderDocBadge={renderDocBadge}
            renderAdmissionBadge={renderAdmissionBadge}
          />
        )}
        {editStudent && (
          <SiswaEditModal
            editStudent={editStudent}
            setEditStudent={setEditStudent}
            handleSaveEdit={handleSaveEdit}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default SiswaBase;
