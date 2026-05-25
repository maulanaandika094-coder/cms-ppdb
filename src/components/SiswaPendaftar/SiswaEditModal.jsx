import React from 'react';
import { motion } from 'framer-motion';
import { X, Edit2, Save } from 'lucide-react';

const SiswaEditModal = ({ 
  editStudent, 
  setEditStudent, 
  handleSaveEdit 
}) => {
  if (!editStudent) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-bg-card w-full max-w-lg rounded-3xl shadow-xl border border-border overflow-hidden flex flex-col"
      >
        <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-primary/5">
          <h3 className="text-lg font-bold text-text-main flex items-center gap-2">
            <Edit2 size={20} className="text-primary"/>
            Edit Data Pendaftar
          </h3>
          <button onClick={() => setEditStudent(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-bg-soft text-text-muted transition-colors">
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6 space-y-5">
          <div>
            <label className="text-[13px] font-bold text-text-muted block mb-1.5 ml-1">Nama Lengkap</label>
            <input 
              type="text" 
              value={editStudent.name}
              onChange={(e) => setEditStudent({...editStudent, name: e.target.value})}
              className="w-full px-4 py-3 bg-bg-soft border border-border rounded-xl text-text-main focus:bg-bg-card focus:border-primary outline-none transition-all font-bold"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-bold text-text-muted block mb-1.5 ml-1">NISN</label>
              <input 
                type="text" 
                value={editStudent.nisn}
                onChange={(e) => setEditStudent({...editStudent, nisn: e.target.value})}
                className="w-full px-4 py-3 bg-bg-soft border border-border rounded-xl text-text-main focus:bg-bg-card focus:border-primary outline-none transition-all font-bold"
              />
            </div>
            <div>
              <label className="text-[13px] font-bold text-text-muted block mb-1.5 ml-1">Jurusan</label>
              <select 
                value={editStudent.track}
                onChange={(e) => setEditStudent({...editStudent, track: e.target.value})}
                className="w-full px-4 py-3 bg-bg-soft border border-border rounded-xl text-text-main focus:bg-bg-card focus:border-primary outline-none transition-all font-bold"
              >
                <option>TKJ</option>
                <option>Akuntansi</option>
                <option>ATP</option>
                <option>DKV</option>
                <option>TKR</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-[13px] font-bold text-text-muted block mb-1.5 ml-1">Asal Sekolah</label>
            <input 
              type="text" 
              value={editStudent.school}
              onChange={(e) => setEditStudent({...editStudent, school: e.target.value})}
              className="w-full px-4 py-3 bg-bg-soft border border-border rounded-xl text-text-main focus:bg-bg-card focus:border-primary outline-none transition-all font-bold"
            />
          </div>
        </div>

        <div className="p-6 pt-4 border-t border-border flex gap-3 bg-bg-soft/50">
          <button onClick={() => setEditStudent(null)} className="flex-1 py-3.5 bg-bg-card border border-border rounded-xl text-text-main font-bold hover:bg-bg-soft transition-all">Batal</button>
          <button onClick={handleSaveEdit} className="flex-1 py-3.5 bg-primary text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
            <Save size={18} /> Simpan Perubahan
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SiswaEditModal;
