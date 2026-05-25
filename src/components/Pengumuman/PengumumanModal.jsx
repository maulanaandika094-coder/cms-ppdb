import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, Plus, Edit3, Image as ImageIcon, X, Send, 
  BellRing, FileText, AlertTriangle, Lock
} from 'lucide-react';

const PengumumanModal = ({
  isModalOpen,
  setIsModalOpen,
  newAnnCategory,
  setNewAnnCategory,
  newAnnTitle,
  setNewAnnTitle,
  newAnnContent,
  setNewAnnContent,
  editingId,
  setEditingId,
  handleSubmit
}) => {

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setNewAnnTitle('');
    setNewAnnContent('');
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-bg-card w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden shadow-primary/10 flex flex-col"
          >
            <div className="px-8 py-6 border-b border-border flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                  {editingId ? <Edit3 size={20} /> : <Plus size={20} />}
                </div>
                <h3 className="text-lg font-bold text-text-main">
                  {editingId ? 'Edit Pengumuman' : 'Buat Pengumuman Baru'}
                </h3>
              </div>
              <button 
                onClick={handleClose}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-soft text-text-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 text-left scroll-smooth">
              {/* Category Tabs */}
              <div>
                <label className="block text-[11px] font-black text-text-muted uppercase tracking-widest mb-4 ml-1">Pilih Jenis Pengumuman</label>
                <div className="flex p-1.5 bg-bg-soft rounded-[20px] gap-1 relative">
                  {['Informasi', 'Hasil Seleksi', 'Peringatan'].map((cat) => (
                    <button 
                      key={cat} 
                      onClick={() => setNewAnnCategory(cat)}
                      className={`flex-1 py-3 rounded-[16px] text-[13px] font-extrabold transition-all relative z-10 ${
                        newAnnCategory === cat 
                        ? 'text-primary' 
                        : 'text-text-muted hover:text-text-main'
                      }`}
                    >
                      {newAnnCategory === cat && (
                        <motion.div 
                          layoutId="modalTabActive"
                          className="absolute inset-0 bg-bg-card rounded-[16px] shadow-sm"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-20 flex items-center justify-center gap-2">
                        {cat === 'Informasi' && <Megaphone size={16} />}
                        {cat === 'Hasil Seleksi' && <FileText size={16} />}
                        {cat === 'Peringatan' && <AlertTriangle size={16} />}
                        {cat}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={newAnnCategory}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-[12px] font-bold text-text-muted uppercase mb-3 ml-1">Judul Pengumuman</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={newAnnTitle}
                        onChange={(e) => setNewAnnTitle(e.target.value)}
                        placeholder={newAnnCategory === 'Hasil Seleksi' ? "Contoh: Pengumuman Kelulusan Tahap Final..." : "Masukkan judul pesan..."}
                        className="w-full px-5 py-4 bg-bg-soft border border-border rounded-2xl text-[14px] font-bold text-text-main focus:bg-bg-card focus:border-primary transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* DYNAMIC FORM CONTENT */}
                  {newAnnCategory === 'Hasil Seleksi' ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 bg-bg-soft border border-border rounded-2xl">
                          <label className="block text-[11px] font-black text-text-muted uppercase mb-3">Target Publikasi</label>
                          <div className="space-y-3">
                             {['Semua Pendaftar', 'Hanya Yang Lolos', 'Hanya Yang Tidak Lolos'].map(target => (
                               <label key={target} className="flex items-center gap-3 cursor-pointer group">
                                  <input type="radio" name="target" className="w-4 h-4 text-primary border-border focus:ring-primary" defaultChecked={target === 'Semua Pendaftar'} />
                                  <span className="text-[13px] font-bold text-text-muted group-hover:text-text-main transition-colors">{target}</span>
                               </label>
                             ))}
                          </div>
                        </div>
                        <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                           <label className="block text-[11px] font-black text-emerald-500 uppercase mb-3 tracking-wider">Tahap Aktif</label>
                           <select className="w-full bg-bg-card border border-emerald-500/20 rounded-xl px-4 py-3 text-[13px] font-bold text-emerald-500 outline-none">
                             <option>Tahap 1: Administrasi</option>
                             <option>Tahap 2: Tes Potensi</option>
                             <option>Tahap Akhir: Kelulusan</option>
                           </select>
                           <div className="mt-4 flex flex-col gap-2">
                              <span className="text-[10px] font-bold text-emerald-500 uppercase">Input Total Lolos</span>
                              <input type="number" placeholder="Contoh: 150" className="w-full px-4 py-2.5 bg-bg-card text-emerald-500 rounded-xl border border-emerald-500/20 outline-none font-bold" />
                           </div>
                        </div>
                      </div>
                      <div className="p-6 border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-4 bg-bg-soft hover:bg-bg-card hover:border-primary/50 transition-all cursor-pointer group">
                         <div className="w-12 h-12 bg-bg-card rounded-2xl flex items-center justify-center text-text-muted group-hover:text-primary shadow-sm transition-all">
                            <ImageIcon size={24} />
                         </div>
                         <div className="text-center">
                            <p className="text-[13px] font-bold text-text-main">Unggah Berkas Keputusan (PDF)</p>
                            <p className="text-[11px] text-text-muted font-medium mt-1">Maksimal ukuran file 5MB</p>
                         </div>
                      </div>
                    </div>
                  ) : newAnnCategory === 'Peringatan' ? (
                    <div className="space-y-6">
                      <div className="flex gap-4">
                         {['Info Biasa', 'Penting', 'Mendesak'].map(lvl => (
                            <button key={lvl} className={`flex-1 py-4 rounded-2xl border-2 font-black text-[12px] uppercase tracking-wider transition-all ${
                              lvl === 'Mendesak' ? 'bg-rose-50 border-rose-200 text-rose-600 shadow-sm' : 'bg-slate-50 border-slate-50 text-slate-400'
                            }`}>
                              {lvl}
                            </button>
                         ))}
                      </div>
                      <div className="relative">
                        <textarea 
                          rows="6"
                          value={newAnnContent}
                          onChange={(e) => setNewAnnContent(e.target.value)}
                          className="w-full px-6 py-5 bg-rose-50/30 border border-rose-100 rounded-3xl text-[14px] font-bold text-rose-950 focus:bg-white focus:border-rose-400 transition-all outline-none resize-none leading-relaxed"
                          placeholder="Tuliskan pesan instruksi mendesak di sini..."
                        ></textarea>
                        <div className="absolute right-6 top-5">
                           <AlertTriangle className="text-rose-300 animate-pulse" size={24} />
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-5 bg-orange-50 border border-orange-100 rounded-2xl">
                         <input type="checkbox" className="w-5 h-5 rounded-lg border-orange-300 text-orange-600 focus:ring-orange-500" />
                         <div>
                            <p className="text-[13px] font-bold text-orange-900 leading-tight">Gunakan Notifikasi Flash</p>
                            <p className="text-[11px] text-orange-700 font-medium">Pesan ini akan muncul di layar penuh HP siswa.</p>
                         </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="relative">
                        <textarea 
                          placeholder="Tuliskan isi pengumuman secara detail di sini..."
                          rows="10"
                          value={newAnnContent}
                          onChange={(e) => setNewAnnContent(e.target.value)}
                          className="w-full px-6 py-5 bg-bg-soft border border-border rounded-3xl text-[14px] font-medium text-text-main focus:bg-bg-card focus:border-primary transition-all outline-none resize-none leading-relaxed"
                        ></textarea>
                        <div className="absolute right-6 bottom-6 flex gap-2">
                          <button className="p-3 bg-bg-card border border-border rounded-xl text-text-muted hover:text-primary shadow-sm hover:shadow-md transition-all">
                             <ImageIcon size={20} />
                          </button>
                          <button className="p-3 bg-bg-card border border-border rounded-xl text-text-muted hover:text-primary shadow-sm hover:shadow-md transition-all">
                             <Lock size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Summary Card */}
                  <div className={`flex items-center gap-4 p-5 rounded-3xl border transition-all duration-500 ${
                    newAnnCategory === 'Peringatan' ? 'bg-orange-500/10 border-orange-500/20' :
                    newAnnCategory === 'Hasil Seleksi' ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-primary/10 border-primary/20'
                  }`}>
                     <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg ${
                       newAnnCategory === 'Peringatan' ? 'bg-orange-500 shadow-orange-200' :
                       newAnnCategory === 'Hasil Seleksi' ? 'bg-emerald-500 shadow-emerald-200' : 'bg-primary shadow-primary-200'
                     }`}>
                        {newAnnCategory === 'Informasi' && <BellRing size={22} />}
                        {newAnnCategory === 'Hasil Seleksi' && <FileText size={22} />}
                        {newAnnCategory === 'Peringatan' && <AlertTriangle size={22} />}
                     </div>
                     <div>
                        <p className={`text-[12px] font-black uppercase tracking-widest ${
                          newAnnCategory === 'Peringatan' ? 'text-orange-500' :
                          newAnnCategory === 'Hasil Seleksi' ? 'text-emerald-500' : 'text-primary'
                        }`}>Metode Distribusi</p>
                        <p className={`text-[13px] font-bold mt-0.5 ${
                          newAnnCategory === 'Peringatan' ? 'text-orange-200' :
                          newAnnCategory === 'Hasil Seleksi' ? 'text-emerald-200' : 'text-blue-200'
                        }`}>
                          {newAnnCategory === 'Peringatan' 
                            ? 'Broadcasting via Push Notification & Banner Utama.'
                            : newAnnCategory === 'Hasil Seleksi'
                            ? 'Update Status Massal & Email Hasil ke Pendaftar.'
                            : 'Publikasi ke Beranda & Tab Informasi Pendaftaran.'
                          }
                        </p>
                     </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="px-8 py-7 border-t border-border flex gap-4 bg-bg-soft/50">
              <button 
                onClick={handleClose}
                className="px-8 py-4 bg-bg-card border border-border rounded-2xl text-[14px] font-black text-text-muted hover:bg-bg-soft transition-all active:scale-95"
              >
                Batal
              </button>
              <button 
                onClick={handleSubmit}
                className={`flex-1 py-4 text-white rounded-2xl text-[14px] font-black shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95 ${
                  newAnnCategory === 'Peringatan' 
                  ? 'bg-orange-600 shadow-orange-200 hover:bg-orange-700' 
                  : newAnnCategory === 'Hasil Seleksi'
                  ? 'bg-emerald-600 shadow-emerald-200 hover:bg-emerald-700'
                  : 'bg-primary shadow-primary/20 hover:bg-blue-700'
                }`}
              >
                {editingId ? <Edit3 size={18} /> : (newAnnCategory === 'Hasil Seleksi' ? <FileText size={18} /> : 
                 newAnnCategory === 'Peringatan' ? <AlertTriangle size={18} /> : <Send size={18} />)}
                {editingId ? 'Simpan Perubahan' : (newAnnCategory === 'Hasil Seleksi' ? 'Rilis Hasil Seleksi' : 
                 newAnnCategory === 'Peringatan' ? 'Kirim Peringatan' : 'Publikasi Informasi')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PengumumanModal;
