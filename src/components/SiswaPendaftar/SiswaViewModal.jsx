import React from 'react';
import { motion } from 'framer-motion';
import { X, User } from 'lucide-react';

const SiswaViewModal = ({ 
  viewStudent, 
  setViewStudent, 
  t, 
  renderDocBadge, 
  renderAdmissionBadge 
}) => {
  if (!viewStudent) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-bg-card w-full max-w-lg rounded-3xl shadow-xl border border-border overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-primary/5">
          <h3 className="text-lg font-bold text-text-main flex items-center gap-2">
            <User size={20} className="text-primary"/>
            Detail Siswa Pendaftar
          </h3>
          <button onClick={() => setViewStudent(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-bg-soft text-text-muted transition-colors">
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6 space-y-4 overflow-y-auto max-h-[70vh]">
          <div className="flex flex-col gap-1 items-center justify-center mb-6">
            <div className="w-20 h-20 bg-bg-soft rounded-full flex items-center justify-center text-primary mb-2 border-4 border-primary/10">
               <User size={40} />
            </div>
            <h4 className="text-xl font-black text-text-main">{viewStudent.name}</h4>
            <span className="text-[13px] font-bold text-text-muted uppercase tracking-wider text-center">
              ID: {viewStudent.id} • No. Daftar: {viewStudent.no_daftar || '-'} • NISN: {viewStudent.nisn}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Status Pendaftaran */}
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">{t('jurusan')}</span>
               <span className="text-[14px] font-black text-primary">{viewStudent.track}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">{t('statusBerkas')}</span>
               {renderDocBadge(viewStudent.docStatus, viewStudent)}
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1">{t('statusSeleksi')}</span>
               {renderAdmissionBadge(viewStudent.admissionStatus)}
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1">{t('tanggalPendaftaran')}</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.date}</span>
            </div>

            {/* Data Diri Calon Siswa */}
            <div className="col-span-2 border-t border-border pt-4 mt-2">
              <h5 className="text-[14px] font-extrabold text-primary mb-1">Data Pribadi Siswa</h5>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">NIK</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.nik || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Jenis Kelamin</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.jenis_kelamin || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Tempat Lahir</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.tempat_lahir || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Tanggal Lahir</span>
               <span className="text-[14px] font-bold text-text-main">
                 {viewStudent.tanggal_lahir && viewStudent.tanggal_lahir !== '-' ? 
                   new Date(viewStudent.tanggal_lahir).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
               </span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Agama</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.agama || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">No. HP / WhatsApp</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.no_hp || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Email</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.email || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Alamat Lengkap</span>
               <span className="text-[14px] font-bold text-text-main block break-words">{viewStudent.alamat || '-'}</span>
            </div>

            {/* Data Pendidikan */}
            <div className="col-span-2 border-t border-border pt-4 mt-2">
              <h5 className="text-[14px] font-extrabold text-primary mb-1">Asal Sekolah Dasar (SMP)</h5>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Nama Sekolah</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.school}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Akreditasi</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.akreditasi_sekolah || '-'}</span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border">
               <span className="text-[12px] font-bold text-text-muted block mb-1">Tahun Lulus</span>
               <span className="text-[14px] font-bold text-text-main">{viewStudent.tahun_lulus || '-'}</span>
            </div>

            {/* Data Orang Tua / Wali */}
            <div className="col-span-2 border-t border-border pt-4 mt-2">
              <h5 className="text-[14px] font-extrabold text-primary mb-1">Data Orang Tua / Wali</h5>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1.5 border-b border-border pb-1">Ayah Kandung</span>
               <span className="text-[13px] text-text-muted block">Nama: <strong className="text-text-main">{viewStudent.nama_ayah || '-'}</strong></span>
               <span className="text-[13px] text-text-muted block">Pekerjaan: <strong className="text-text-main">{viewStudent.pekerjaan_ayah || '-'}</strong></span>
               <span className="text-[13px] text-text-muted block">No. HP: <strong className="text-text-main">{viewStudent.no_hp_ayah || '-'}</strong></span>
            </div>
            <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
               <span className="text-[12px] font-bold text-text-muted block mb-1.5 border-b border-border pb-1">Ibu Kandung</span>
               <span className="text-[13px] text-text-muted block">Nama: <strong className="text-text-main">{viewStudent.nama_ibu || '-'}</strong></span>
               <span className="text-[13px] text-text-muted block">Pekerjaan: <strong className="text-text-main">{viewStudent.pekerjaan_ibu || '-'}</strong></span>
               <span className="text-[13px] text-text-muted block">No. HP: <strong className="text-text-main">{viewStudent.no_hp_ibu || '-'}</strong></span>
            </div>
            {viewStudent.nama_wali && viewStudent.nama_wali !== '-' && (
              <div className="p-3 bg-bg-soft rounded-2xl border border-border col-span-2">
                 <span className="text-[12px] font-bold text-text-muted block mb-1.5 border-b border-border pb-1">Wali Siswa</span>
                 <span className="text-[13px] text-text-muted block">Nama: <strong className="text-text-main">{viewStudent.nama_wali || '-'}</strong></span>
                 <span className="text-[13px] text-text-muted block">Pekerjaan: <strong className="text-text-main">{viewStudent.pekerjaan_wali || '-'}</strong></span>
                 <span className="text-[13px] text-text-muted block">No. HP: <strong className="text-text-main">{viewStudent.no_hp_wali || '-'}</strong></span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SiswaViewModal;
