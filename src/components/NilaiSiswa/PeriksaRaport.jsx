import React from 'react';
import {
  Save,
  ChevronRight,
  X,
  FileText,
  AlertCircle,
  Trophy
} from 'lucide-react';

import { motion } from 'framer-motion';

const PeriksaRaport = ({
  reviewingStudent,
  setReviewingStudent,
  handleGradeChange,
  calculateTotalScore,
  handleSaveAndSync,
  t
}) => {

  if (!reviewingStudent) return null;

  const score = parseFloat(calculateTotalScore(reviewingStudent.grades)) || 0;
  const isPassed = score >= 75;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-50 flex flex-col p-6 font-sans text-slate-800"
    >
      {/* HEADER */}
      <header className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center border border-slate-200">
            <FileText size={18} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <span>Pemeriksaan Berkas</span>
              <ChevronRight size={12} className="text-slate-300" />
              <span className="text-slate-500 font-medium">{reviewingStudent.school}</span>
            </div>
            <h1 className="text-base font-bold text-slate-800 mt-0.5">
              {reviewingStudent.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          
          <button
            onClick={() => setReviewingStudent(null)}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center border border-transparent hover:border-slate-200"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* WORKSPACE */}
      <div className="flex gap-6 flex-1 min-h-0">
        
        {/* PANEL KIRI: PDF VIEWER */}
        <div className="flex-[1.6] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
          <iframe
            src="/dokumen_siswa.pdf"
            className="w-full h-full border-none"
            title="PDF Viewer"
          />
        </div>

        {/* PANEL KANAN: FORM INPUT */}
        <div className="flex-1 flex flex-col overflow-y-auto pr-1 custom-scrollbar">
          <div className="bg-white border border-slate-200 p-6 rounded-xl flex flex-col gap-6 shadow-sm">
            
            {/* Student Info Card */}
            <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex flex-col gap-3">
              <div className="flex justify-between items-start">
                <span className="text-sm font-black text-blue-600">{reviewingStudent.name}</span>
                <span className="text-xs font-bold text-slate-700">{reviewingStudent.no_daftar || reviewingStudent.id}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Jurusan Pilihan</span>
                  <p className="font-extrabold text-blue-800 mt-0.5">{reviewingStudent.track}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Asal Sekolah</span>
                  <p className="font-extrabold text-slate-800 mt-0.5">{reviewingStudent.school}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                FORMULIR INPUT NILAI RAPOR
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Periksa dokumen di samping dan masukkan nilai rapor dengan teliti.
              </p>
            </div>

            {/* INPUTS GRID */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'sem1', label: t('semester1') },
                { key: 'sem2', label: t('semester2') },
                { key: 'sem3', label: t('semester3') },
                { key: 'sem4', label: t('semester4') },
                { key: 'sem5', label: t('semester5') }
              ].map((sem) => (
                <div
                  key={sem.key}
                  className="flex flex-col gap-1 bg-slate-50 p-3 rounded-lg border border-slate-200 focus-within:border-blue-500 focus-within:bg-white transition-all"
                >
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                    {sem.label}
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      className="w-full bg-transparent text-lg font-bold text-slate-800 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      value={reviewingStudent.grades?.[sem.key] || ''}
                      onFocus={(e) => e.target.select()}
                      onChange={(e) =>
                        handleGradeChange(
                          reviewingStudent.id,
                          sem.key,
                          e.target.value
                        )
                      }
                    />
                    <div className="absolute right-0 flex items-center pointer-events-none">
                      <span className="text-[9px] font-bold tracking-wider text-slate-400 bg-slate-200/60 px-1.5 py-0.5 rounded uppercase">
                        Nilai
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* INPUT PIAGAM (Menggunakan Model Pengisian yang Sama) */}
              <div className="flex flex-col gap-1 bg-slate-50 p-3 rounded-lg border border-slate-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
                <div className="flex items-center gap-1 text-slate-400">
                  <Trophy size={12} />
                  <label className="text-[10px] font-bold uppercase tracking-wide">
                    Nilai Piagam
                  </label>
                </div>
                <div className="relative flex items-center">
                  <input
                    type="number"
                    min="0"
                    max="10"
                    placeholder="0"
                    className="w-full bg-transparent text-lg font-bold text-slate-800 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    value={reviewingStudent.grades?.piagam || ''}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) =>
                      handleGradeChange(
                        reviewingStudent.id,
                        'piagam',
                        e.target.value
                      )
                    }
                  />
                  <div className="absolute right-0 flex items-center gap-1.5 pointer-events-none">
                    <span className="text-sm font-bold text-slate-400">/ 10</span>
                    <span className="text-[9px] font-bold tracking-wider text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded uppercase border border-blue-100">
                      Skala
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* SKOR AKHIR & TOMBOL SIMPAN */}
            <div className="border-t border-slate-100 pt-5 mt-2 flex flex-col gap-4">
              
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Total Nilai Akhir
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-slate-400">
                    <AlertCircle size={12} />
                    <span className="text-[11px]">Rata-rata + Piagam</span>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className={`text-2xl font-bold tracking-tight ${
                      isPassed ? 'text-emerald-600' : 'text-slate-600'
                    }`}
                  >
                    {score.toFixed(1)}
                  </div>
                  <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                    {isPassed ? 'Lolos Ambang Batas' : 'Di Bawah Target'}
                  </div>
                </div>
              </div>

          {/* Pembungkus Tombol agar Rata Tengah */}
<div className="flex justify-center w-full">
  <button
    onClick={() => handleSaveAndSync(reviewingStudent)}
    className="w-56 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 shadow-sm shadow-blue-100"
  >
    
    <span>Simpan</span>
  </button>
</div>
            </div>

          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PeriksaRaport;