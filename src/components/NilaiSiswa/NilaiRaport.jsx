import React, { useState } from 'react';
import { 
  Search, 
  Calculator,
  FileDown,
  Pencil,
  PencilLine,
  FileText,
  Trophy,
  Zap
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import PeriksaRaport from './PeriksaRaport';

const NilaiRaport = ({ applicants, setApplicants, activeTab }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [reviewingStudent, setReviewingStudent] = useState(null);

  const handleGradeChange = (id, field, value) => {
    const val = Math.min(100, Math.max(0, parseFloat(value) || 0));
    setApplicants(prev => prev.map(s => 
      s.id === id ? { ...s, grades: { ...s.grades, [field]: val } } : s
    ));
    
    if (reviewingStudent && reviewingStudent.id === id) {
      setReviewingStudent(prev => ({
        ...prev,
        grades: { ...prev.grades, [field]: val }
      }));
    }
  };

  const calculateAverage = (grades) => {
    if (!grades) return 0;
    const sum = (parseFloat(grades.sem1) || 0) + (parseFloat(grades.sem2) || 0) + (parseFloat(grades.sem3) || 0) + (parseFloat(grades.sem4) || 0) + (parseFloat(grades.sem5) || 0);
    return sum / 5;
  };

  const calculateTotalScore = (grades) => {
    if (!grades) return "0.00";
    const avgRaport = calculateAverage(grades);
    const piagam = parseFloat(grades.piagam) || 0;
    const total = avgRaport + piagam;
    return total.toFixed(2);
  };

  const handleSaveAndSync = (student) => {
    const total = parseFloat(calculateTotalScore(student.grades));
    const newStatus = total >= 75 ? 'Lolos' : 'Tidak Lolos';
    
    setApplicants(prev => prev.map(s => 
      s.id === student.id 
        ? { ...s, admissionStatus: newStatus } 
        : s
    ));
    
    setReviewingStudent(null);
    alert(`Data disinkronkan! Skor Akhir ${total}. Status ${student.name} kini "${newStatus}"`);
  };

  const isInputted = (s) => {
    const grades = s.grades || {};
    return (parseFloat(grades.sem1) || 0) > 0 ||
           (parseFloat(grades.sem2) || 0) > 0 ||
           (parseFloat(grades.sem3) || 0) > 0 ||
           (parseFloat(grades.sem4) || 0) > 0 ||
           (parseFloat(grades.sem5) || 0) > 0;
  };

  const filteredStudents = (applicants || []).filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'nilai-raport-sudah') {
      return matchesSearch && isInputted(s);
    }
    if (activeTab === 'nilai-raport-belum') {
      return matchesSearch && !isInputted(s);
    }
    return matchesSearch;
  });

  return (
    <div className="relative min-h-[600px] animate-in fade-in slide-in-from-bottom-2 duration-500">
      <AnimatePresence>
        {!reviewingStudent ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header Area */}
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-[24px] font-extrabold text-text-main mb-1 flex items-center gap-3">
                   <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <Calculator size={24} />
                   </div>
                   Nilai Raport
                </h1>
                <p className="text-text-muted text-[14px]">
                  Kelola nilai raport siswa untuk menentukan skor akhir.
                </p>
              </div>
            </div>

            {/* Search Card */}
            <div className="bg-bg-card p-4 px-6 rounded-[24px] shadow-sm border border-border flex items-center gap-4 mb-8">
                <div className="flex items-center gap-3 bg-bg-soft border border-border px-4 py-2.5 rounded-xl flex-1 focus-within:border-primary transition-all">
                    <Search size={18} className="text-text-muted" />
                    <input 
                        type="text" 
                        placeholder={t('cariNamaID')} 
                        className="border-none bg-transparent outline-none w-full text-[14px] text-text-main placeholder:text-text-muted/50"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-bg-soft border border-border text-text-main font-bold rounded-xl hover:bg-bg-card transition-all text-[13px]">
                   <FileDown size={16} /> Export
                </button>
            </div>

            {/* Table Section */}
            <div className="bg-bg-card rounded-[28px] shadow-sm border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-bg-soft/30">
                      <th className="text-left py-5 px-6 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('idDaftar')}</th>
                      <th className="text-left py-5 px-2 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('namaLengkap')}</th>
                      <th className="text-center py-5 px-1 text-[11px] font-bold text-text-muted uppercase tracking-widest">Rata Raport</th>
                      <th className="text-center py-5 px-1 text-[11px] font-bold text-emerald-500 uppercase tracking-widest">{t('bonusPiagam')}</th>
                      <th className="text-center py-5 px-2 text-[12px] font-bold text-primary uppercase tracking-widest">{t('totalSkor')}</th>
                      <th className="text-right py-5 px-6 text-[12px] font-bold text-text-muted uppercase tracking-widest">{t('aksi')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredStudents.map((item) => {
                      const avg = calculateAverage(item.grades).toFixed(2);
                      const total = calculateTotalScore(item.grades);
                      return (
                        <tr key={item.id} className="hover:bg-bg-soft/50 transition-all group">
                          <td className="py-5 px-6">
                            <span className="text-[13px] font-bold text-primary bg-primary/5 px-2.5 py-1 rounded-lg border border-primary/10">
                                {item.id}
                            </span>
                          </td>
                          <td className="py-5 px-2">
                            <div className="flex flex-col">
                                <span className="text-[14px] font-black text-text-main group-hover:text-primary transition-colors cursor-pointer">{item.name}</span>
                                <span className="text-[11px] text-text-muted font-bold uppercase tracking-tight">{item.school}</span>
                            </div>
                          </td>
                          <td className="py-5 px-1 text-center text-[13px] font-bold text-text-muted">{avg}</td>
                          <td className="py-5 px-1 text-center font-black">
                            {item.grades?.piagam > 0 ? (
                               <span className="text-[12px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">+{item.grades.piagam}</span>
                            ) : (
                               <span className="text-[12px] text-text-muted/30">-</span>
                            )}
                          </td>
                          <td className="py-5 px-2">
                            <div className="flex justify-center">
                                <div className={`px-3 py-1.5 rounded-xl font-black text-[14px] border shadow-sm ${
                                    parseFloat(total) >= 75 
                                    ? 'bg-primary/10 text-primary border-primary/20' 
                                    : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                                }`}>
                                    {total}
                                </div>
                            </div>
                          </td>
                          <td className="py-5 px-6">
                             <div className="flex justify-end">
                                {isInputted(item) ? (
                                  <button 
                                    onClick={() => setReviewingStudent(item)}
                                    className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-primary text-primary text-[12px] font-bold rounded-xl hover:bg-primary/5 transition-all active:scale-95"
                                  >
                                    <PencilLine size={13} /> Edit
                                  </button>
                                ) : (
                                  <button 
                                    onClick={() => setReviewingStudent(item)}
                                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-[12px] font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
                                  >
                                    <Pencil size={13} /> Input
                                  </button>
                                )}
                             </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="px-8 py-4 bg-primary/5 border-t border-border flex justify-between items-center">
                 <p className="text-[11px] text-text-muted font-bold tracking-tight uppercase">
                    * Total Skor = Rata Raport + Bonus Poin Piagam.
                 </p>
                 <div className="flex items-center gap-2 text-[11px] font-black text-emerald-500">
                    <Zap size={14} /> AUTOMATIC RANKING SYSTEM ACTIVE
                 </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <PeriksaRaport 
             reviewingStudent={reviewingStudent} 
             setReviewingStudent={setReviewingStudent} 
             handleGradeChange={handleGradeChange} 
             calculateTotalScore={calculateTotalScore} 
             handleSaveAndSync={handleSaveAndSync}
             t={t}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default NilaiRaport;
