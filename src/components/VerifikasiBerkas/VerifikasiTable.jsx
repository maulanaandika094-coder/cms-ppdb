import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Clock,
  ExternalLink,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

const VerifikasiTable = ({
  t,
  filteredApplicants,
  applicants,
  trackMap,
  getDocIcon,
  getStatusBadge,
  handleInspect
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Reset page when data/filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredApplicants.length]);

  const totalPages = Math.ceil(filteredApplicants.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedApplicants = filteredApplicants.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-bg-card rounded-[20px] shadow-sm border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="text-center py-4 px-6 text-[13px] font-bold text-text-muted uppercase tracking-wider whitespace-nowrap">ID</th>
              <th className="text-center py-4 px-6 text-[13px] font-bold text-text-muted uppercase tracking-wider min-w-[180px]">{t('siswa')}</th>
              <th className="text-center py-4 px-4 text-[13px] font-bold text-text-muted uppercase tracking-wider">NISN</th>
              <th className="text-center py-4 px-4 text-[13px] font-bold text-text-muted uppercase tracking-wider">{t('jurusan')}</th>
              <th className="text-center py-4 px-4 text-[13px] font-bold text-text-muted uppercase tracking-wider whitespace-nowrap">{t('asal Sekolah') || 'Asal Sekolah'}</th>
              <th className="text-center py-4 px-4 text-[13px] font-bold text-text-muted uppercase tracking-wider whitespace-nowrap">{t('noHp')}</th>
              <th className="text-center py-4 px-4 text-[13px] font-bold text-text-muted uppercase tracking-wider">{t('alamat')}</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">SKL</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">RPRT</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">KK</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">AKTA</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">FOTO</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">KTP.A</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">KTP.I</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">SPTJM</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">PGM</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">OSIS</th>
              <th className="text-center py-4 px-2 text-[13px] font-bold text-text-muted uppercase tracking-wider">PRMK</th>
              <th className="text-center py-4 px-4 text-[13px] font-bold text-text-muted uppercase tracking-wider">{t('status')}</th>
              <th className="text-right py-4 px-6 text-[13px] font-bold text-text-muted uppercase tracking-wider">{t('aksi')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedApplicants.length > 0 ? (
              paginatedApplicants.map((item) => (
                <tr key={item.id} className="hover:bg-bg-soft transition-colors group">
                  <td className="py-4 px-6 text-center">
                    <span className="font-bold text-text-main text-[13px] whitespace-nowrap">{item.id}</span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="font-bold text-text-main text-[14px]">{item.name}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[13px] text-text-muted font-medium">{item.nisn}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="px-2.5 py-1 bg-primary/5 text-primary text-[11px] font-bold rounded-full border border-primary/10 whitespace-nowrap">
                       {trackMap[item.track] || item.track}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[13px] text-text-muted font-medium whitespace-nowrap">{item.school}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[13px] text-text-muted font-medium">{item.no_hp || '-'}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[13px] text-text-muted font-medium truncate max-w-[150px] mx-auto block" title={item.alamat}>{item.alamat || '-'}</span>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.ijazah, item.docRemarks?.['Ijazah'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.raport, item.docRemarks?.['Raport'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.kk, item.docRemarks?.['KK'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.akta, item.docRemarks?.['Akta Kelahiran'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.foto, item.docRemarks?.['Foto 3x4'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.ktpAyah, item.docRemarks?.['KTP Ayah'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.ktpIbu, item.docRemarks?.['KTP Ibu'])}</div>
                  </td>
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">{getDocIcon(item.docs?.sptjm, item.docRemarks?.['SPTJM'])}</div>
                  </td>
                  
                  {/* PGM (Piagam) */}
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">
                      {item.docs?.piagam ? getDocIcon(item.docs.piagam, item.docRemarks?.['Piagam']) : <span className="text-text-muted font-medium">-</span>}
                    </div>
                  </td>
                  
                  {/* OSIS */}
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">
                      {item.docs?.skOsis ? getDocIcon(item.docs.skOsis, item.docRemarks?.['SK OSIS']) : <span className="text-text-muted font-medium">-</span>}
                    </div>
                  </td>
                  
                  {/* PRMK (Pramuka) */}
                  <td className="py-4 px-2 text-center">
                    <div className="flex justify-center">
                      {item.docs?.skPramuka ? getDocIcon(item.docs.skPramuka, item.docRemarks?.['SK Pramuka']) : <span className="text-text-muted font-medium">-</span>}
                    </div>
                  </td>

                  <td className="py-4 px-4 text-center">
                    <div className="flex flex-col items-center gap-2">
                       {getStatusBadge(item.verificationStatus || 'Pending')}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => handleInspect(item)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-bg-soft text-text-main rounded-lg font-bold text-[13px] hover:bg-primary hover:text-white transition-all shadow-sm border border-border whitespace-nowrap"
                    >
                      {t('periksa')} <ExternalLink size={14} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="20" className="text-center py-16 text-text-muted font-medium">
                  {t('noMatchingData')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-6 py-6 border-t border-border flex justify-between items-center bg-bg-card">
        <span className="text-[14px] text-text-muted font-medium">
          {t('menampilkan')} <b className="text-text-main">{paginatedApplicants.length}</b> {t('dari')} <b className="text-text-main">{filteredApplicants.length}</b> {t('siswa')}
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
  );
};

export default VerifikasiTable;