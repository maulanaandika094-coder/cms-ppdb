import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  XCircle, 
  Clock,
  ChevronRight,
  X,
  FileText,
  User,
  AlertCircle,
  Save,
  MessageSquare
} from 'lucide-react';
// React PDF removed to prevent UI freezes

const VerifikasiModal = ({
  t,
  isModalOpen,
  setIsModalOpen,
  selectedStudent,
  trackMap,
  docLabelMap,
  activeDocTab,
  setActiveDocTab,
  tempStatus,
  setTempStatus,
  remarks,
  setRemarks,
  handleSaveVerification,
  getDocIcon
}) => {

  return (
    <AnimatePresence>
      {isModalOpen && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-bg-card w-full max-w-6xl h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-border"
          >
            {/* Modal Header */}
            <div className="px-8 py-5 border-b border-border flex items-center justify-between bg-bg-card sticky top-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">{selectedStudent.name}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-0.5">
                    <p className="text-sm text-text-muted"><b className="text-primary">ID:</b> {selectedStudent.id}</p>
                    <p className="text-sm text-text-muted"><b className="text-primary">NISN:</b> {selectedStudent.nisn}</p>
                    <p className="text-sm text-text-muted"><b className="text-primary">HP:</b> {selectedStudent.no_hp}</p>
                    <p className="text-sm text-text-muted"><b className="text-primary">Sekolah:</b> {selectedStudent.school}</p>
                    <p className="text-sm text-text-muted"><b className="text-primary">Jurusan:</b> {trackMap[selectedStudent.track] || selectedStudent.track}</p>
                  </div>
                  <p className="text-[12px] text-text-muted mt-1 italic"><b className="text-primary not-italic">Alamat:</b> {selectedStudent.alamat}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-soft text-text-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 flex overflow-hidden">
              {/* Left Sidebar - Doc Tabs */}
              <div className="w-[280px] bg-bg-soft border-r border-border flex flex-col h-full overflow-hidden">
                <div className="p-6 pb-2">
                  <span className="text-[12px] font-bold text-text-muted uppercase tracking-wider ml-1">{t('dokumenSiswa') || 'Dokumen Siswa'}</span>
                </div>
                
                <div className="flex-1 overflow-y-auto px-6 py-2 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
                  {[
                    'Ijazah', 'KK', 'Akta Kelahiran', 'Foto 3x4', 
                    'Raport', 'KTP Ayah', 'KTP Ibu', 'SPTJM', 
                    'KIP', 'Piagam', 'SK OSIS', 'SK Pramuka'
                  ].map((doc) => (
                    <button
                      key={doc}
                      onClick={() => setActiveDocTab(doc)}
                      className={`w-full flex-shrink-0 flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
                        activeDocTab === doc 
                        ? 'bg-bg-card text-primary shadow-sm border border-primary/20 font-bold' 
                        : 'text-text-muted hover:bg-bg-soft'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 flex items-center justify-center">
                          {tempStatus[doc] ? getDocIcon(tempStatus[doc]) : <FileText size={18} />}
                        </div>
                        <span className="text-[14px]">{docLabelMap[doc] || doc}</span>
                      </div>
                      <ChevronRight size={14} className={activeDocTab === doc ? 'opacity-100' : 'opacity-0'} />
                    </button>
                  ))}
                </div>
                
                <div className="p-6 mt-auto">
                  <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <AlertCircle size={16} />
                      <span className="text-[12px] font-bold">{t('panduanAdmin')}</span>
                    </div>
                    <p className="text-[11px] text-text-muted leading-relaxed">
                      {t('panduanDesc')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Center - Image/PDF Preview */}
              <div className="flex-1 bg-black/20 p-8 flex flex-col items-center justify-center overflow-auto">
                {(() => {
                  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
                  const backendBaseUrl = apiBaseUrl.replace(/\/api\/?$/, '');
                  const docDetail = selectedStudent.docDetails?.[activeDocTab] || {};
                  const docPath = docDetail.path;
                  const docUrl = docPath ? `${backendBaseUrl}${docPath}` : null;

                  if (!docUrl) {
                    return (
                      <div className="text-center text-text-muted p-8 bg-bg-card rounded-2xl border border-border shadow-md">
                        <FileText size={48} className="mx-auto mb-3 text-text-muted opacity-40 animate-pulse" />
                        <p className="text-sm font-bold text-text-main">Berkas Belum Diunggah</p>
                        <p className="text-xs text-text-muted mt-1">Siswa belum mengunggah dokumen {docLabelMap[activeDocTab] || activeDocTab} ini.</p>
                      </div>
                    );
                  }

                  const isImage = docPath.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i);
                  if (isImage) {
                    return (
                      <div className="max-w-full max-h-full bg-bg-card rounded-lg shadow-2xl border border-border overflow-hidden relative p-4 flex items-center justify-center">
                        <img 
                          src={docUrl} 
                          className="max-w-[450px] max-h-[550px] object-contain rounded-md"
                          alt={activeDocTab}
                          onError={(e) => {
                            e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4';
                          }}
                        />
                      </div>
                    );
                  }

                  // Default to PDF - previewed using high-performance native iframe to prevent freezing
                  return (
                    <div className="w-full max-w-2xl aspect-[1/1.4] bg-bg-card rounded-lg shadow-xl border border-border overflow-hidden">
                      <iframe 
                        src={docUrl} 
                        className="w-full h-full border-none"
                        title={activeDocTab}
                      />
                    </div>
                  );
                })()}
              </div>

              {/* Right - Inspection Panel */}
              <div className="w-[340px] bg-bg-card border-l border-border flex flex-col h-full">
                <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
                  <div className="mb-8">
                    <label className="block text-[12px] font-bold text-text-muted uppercase mb-4">{t('penilaianDokumen') || 'Penilaian Dokumen'}</label>
                    <div className="space-y-3">
                      <button 
                        onClick={() => setTempStatus(prev => ({ ...prev, [activeDocTab]: 'verified' }))}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all font-bold ${
                          (tempStatus[activeDocTab]?.toLowerCase() === 'verified' || tempStatus[activeDocTab]?.toLowerCase() === 'approve')
                          ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' 
                          : 'border-border text-text-muted hover:bg-bg-soft'
                        }`}
                      >
                         <span className="flex items-center gap-3"><CheckCircle2 size={20} /> {t('approve') || 'Setujui Berkas'}</span>
                         {(tempStatus[activeDocTab]?.toLowerCase() === 'verified' || tempStatus[activeDocTab]?.toLowerCase() === 'approve') && (
                           <div className="w-5 h-5 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                           </div>
                         )}
                      </button>
                      
                      <button 
                        onClick={() => setTempStatus(prev => ({ ...prev, [activeDocTab]: 'revision' }))}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all font-bold ${
                          (tempStatus[activeDocTab]?.toLowerCase() === 'revision' || tempStatus[activeDocTab]?.toLowerCase() === 'perlu revisi')
                          ? 'border-orange-500 bg-orange-500/10 text-orange-600' 
                          : 'border-border text-text-muted hover:bg-bg-soft'
                        }`}
                      >
                         <span className="flex items-center gap-3"><Clock size={20} /> {t('perluRevisiBtn') || 'Perlu Revisi'}</span>
                         {(tempStatus[activeDocTab]?.toLowerCase() === 'revision' || tempStatus[activeDocTab]?.toLowerCase() === 'perlu revisi') && (
                           <div className="w-5 h-5 rounded-full border-2 border-orange-500 bg-orange-500 flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                           </div>
                         )}
                      </button>
                      
                      <button 
                        onClick={() => setTempStatus(prev => ({ ...prev, [activeDocTab]: 'rejected' }))}
                        className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all font-bold ${
                          (tempStatus[activeDocTab]?.toLowerCase() === 'rejected' || tempStatus[activeDocTab]?.toLowerCase() === 'salah')
                          ? 'border-rose-500 bg-rose-500/10 text-rose-500' 
                          : 'border-border text-text-muted hover:bg-bg-soft'
                        }`}
                      >
                         <span className="flex items-center gap-3"><XCircle size={20} /> {t('tolakBtn') || 'Tolak Berkas'}</span>
                         {(tempStatus[activeDocTab]?.toLowerCase() === 'rejected' || tempStatus[activeDocTab]?.toLowerCase() === 'salah') && (
                           <div className="w-5 h-5 rounded-full border-2 border-rose-500 bg-rose-500 flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                         )}
                      </button>
                    </div>
                    
                    <div className="mt-4 p-3 bg-bg-soft rounded-xl border border-border flex items-start gap-2">
                       <AlertCircle size={14} className="text-text-muted mt-0.5 shrink-0" />
                       <p className="text-[10px] text-text-muted font-medium leading-relaxed italic">
                         Hasil penilaian berkas ini akan otomatis menyinkronkan <b>Status Berkas</b> utama siswa saat Anda menekan tombol simpan.
                       </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-[12px] font-bold text-text-muted uppercase mb-2">{t('catatanSiswa')}</label>
                    <div className="relative">
                      <textarea 
                        className="w-full h-32 p-4 bg-bg-soft border border-border rounded-2xl text-sm focus:bg-bg-card focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none text-text-main"
                        placeholder={t('placeholderCatatan')}
                        value={remarks[activeDocTab] || ''}
                        onChange={(e) => setRemarks(prev => ({ ...prev, [activeDocTab]: e.target.value }))}
                      ></textarea>
                      <MessageSquare size={16} className="absolute top-4 right-4 text-text-muted/30" />
                    </div>
                  </div>
                </div>

                {/* Pinned Footer */}
                <div className="p-8 pt-6 border-t border-border bg-bg-soft/50 flex gap-3">
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3.5 rounded-xl text-[14px] font-bold text-text-muted hover:bg-bg-soft transition-all bg-bg-card border border-border"
                  >
                    {t('batal')}
                  </button>
                  <button 
                     onClick={handleSaveVerification}
                     className="flex-[1.5] py-3.5 rounded-xl bg-primary text-white text-[14px] font-bold shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Save size={18} /> {t('simpan')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default VerifikasiModal;
