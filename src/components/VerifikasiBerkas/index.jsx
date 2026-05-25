import React, { useState, useEffect } from 'react';
import {
  FileCheck,
  FileWarning,
  FileClock,
  Search,
  Filter
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import VerifikasiTable from './VerifikasiTable';
import VerifikasiModal from './VerifikasiModal';
import { mapStudentList } from '../../utils/studentMapper';
import {
  getStatusMap,
  getTrackMap,
  getDocLabelMap,
  getInitialDocs,
  getInitialRemarks
} from './constants';
import {
  getDocIcon,
  getStatusBadge,
  calculateVerificationStatuses
} from './VerifikasiHelpers';
import { fetchBerkasAll, saveVerificationApi } from '../../services/verificationApi';

const VerifikasiBerkas = ({ applicants, setApplicants }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeDocTab, setActiveDocTab] = useState('Ijazah');
  const [tempStatus, setTempStatus] = useState({});
  const [remarks, setRemarks] = useState({}); // Per-document remarks object
  const [berkasList, setBerkasList] = useState([]);

  useEffect(() => {
    const getBerkas = async () => {
      const list = await fetchBerkasAll();
      setBerkasList(list);
    };
    getBerkas();
  }, []);

  const statusMap = getStatusMap(t);
  const trackMap = getTrackMap(t);
  const docLabelMap = getDocLabelMap(t);

  const mergedApplicants = mapStudentList(applicants, berkasList, t);

  const filteredApplicants = mergedApplicants.filter((item) => {
    const searchStr = (item.name + item.id).toLowerCase();
    const matchesSearch = searchStr.includes(searchTerm.toLowerCase());
    const currentStatus = item.verificationStatus || 'Pending';
    const matchesStatus = statusFilter === 'Semua Status' || currentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleInspect = (student) => {
    setSelectedStudent(student);
    setTempStatus(getInitialDocs(student));
    setRemarks(getInitialRemarks(student));
    setIsModalOpen(true);
  };

  const handleSaveVerification = async () => {
    // Menghapus properti KIP agar sinkron dengan tabel verifikasi yang baru
    const updatedDocs = {
      ijazah: tempStatus['Ijazah'],
      kk: tempStatus['KK'],
      akta: tempStatus['Akta Kelahiran'],
      foto: tempStatus['Foto 3x4'],
      raport: tempStatus['Raport'],
      ktpAyah: tempStatus['KTP Ayah'],
      ktpIbu: tempStatus['KTP Ibu'],
      sptjm: tempStatus['SPTJM'],
      piagam: tempStatus['Piagam'],
      skOsis: tempStatus['SK OSIS'],
      skPramuka: tempStatus['SK Pramuka']
    };

    const { finalVerificationStatus, globalDocStatus } = calculateVerificationStatuses(updatedDocs);
    const hasDocIds = Object.values(selectedStudent.docDetails || {}).some(d => d && (d.id || d._id));

    try {
      const studentDbId = selectedStudent._id || selectedStudent.userId || selectedStudent.id;
      await saveVerificationApi(studentDbId, tempStatus, remarks, updatedDocs, selectedStudent, finalVerificationStatus);
      console.log('Document validation saved successfully on server');
      
      setApplicants(prev => prev.map(app =>
        app.id === selectedStudent.id ? {
          ...app,
          docs: updatedDocs,
          docDetails: hasDocIds ? (() => {
            const updatedDetails = { ...(app.docDetails || {}) };
            Object.entries(tempStatus).forEach(([uiLabel, status]) => {
              if (updatedDetails[uiLabel]) {
                let backendStatus = 'PENDING';
                const s = (status || '').toLowerCase();
                if (s === 'verified' || s === 'approve' || s === 'approved') backendStatus = 'APPROVED';
                else if (s === 'revision' || s === 'revisi' || s === 'perlu revisi') backendStatus = 'REVISI';
                else if (s === 'rejected' || s === 'salah' || s === 'ditolak') backendStatus = 'REJECTED';
  
                updatedDetails[uiLabel] = {
                  ...updatedDetails[uiLabel],
                  status: backendStatus,
                  keterangan: remarks[uiLabel] || null
                };
              }
            });
            return updatedDetails;
          })() : app.docDetails,
          verificationStatus: finalVerificationStatus,
          docStatus: globalDocStatus,
          docRemarks: remarks
        } : app
      ));
  
      alert(`Hasil Sinkronisasi: Status Berkas ${selectedStudent.name} kini ${globalDocStatus}`);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving validation to API:', err);
      alert('Gagal menyimpan ke server API. Pastikan server/ngrok Anda aktif. Error: ' + err.message);
    }
  };

  const handleStatusBadgeLocal = (status) => getStatusBadge(status, statusMap);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header Area */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-[24px] font-extrabold text-text-main mb-1">
            {t('verifikasiTitle')}
          </h1>
          <p className="text-text-muted text-[14px]">
            {t('verifikasiDesc')}
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-bg-card p-6 rounded-[20px] shadow-sm border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
            <FileClock size={24} />
          </div>
          <div>
            <span className="text-[14px] text-text-muted font-medium block">{t('menungguAntrean')}</span>
            <span className="text-[24px] font-bold text-text-main">
              {mergedApplicants.filter(a => a.verificationStatus === 'Pending' || a.docStatus === 'Proses').length} {t('siswa')}
            </span>
          </div>
        </div>
        <div className="bg-bg-card p-6 rounded-[20px] shadow-sm border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
            <FileWarning size={24} />
          </div>
          <div>
            <span className="text-[14px] text-text-muted font-medium block">{t('perluRevisi')}</span>
            <span className="text-[24px] font-bold text-text-main">
              {mergedApplicants.filter(a => a.verificationStatus === 'Revision' || a.docStatus === 'Perlu Revisi').length} {t('siswa')}
            </span>
          </div>
        </div>
        <div className="bg-bg-card p-6 rounded-[20px] shadow-sm border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <FileCheck size={24} />
          </div>
          <div>
            <span className="text-[14px] text-text-muted font-medium block">{t('berhasilTerverifikasiStatus')}</span>
            <span className="text-[24px] font-bold text-text-main">
              {mergedApplicants.filter(a => a.verificationStatus === 'Verified' || a.docStatus === 'Approve').length} {t('siswa')}
            </span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-bg-card p-4 px-6 rounded-[18px] mb-6 shadow-sm flex justify-between items-center border border-border">
        <div className="flex items-center gap-3 bg-bg-soft border border-border px-4 py-2.5 rounded-xl w-[400px] focus-within:border-primary transition-all">
          <Search size={18} className="text-text-muted" />
          <input
            type="text"
            placeholder={t('cariNamaID')}
            className="bg-transparent border-none outline-none w-full text-[14px] text-text-main placeholder:text-text-muted/50"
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
            <option value="Verified">{t('terverifikasiStatus')}</option>
            <option value="Pending">{t('menungguStatus')}</option>
            <option value="Revision">{t('revisionStatus')}</option>
            <option value="Rejected">{t('ditolakStatus') || 'DITOLAK'}</option>
          </select>
          <button className="p-2.5 bg-bg-soft border border-border rounded-xl text-text-muted hover:text-primary hover:bg-primary/5 transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <VerifikasiTable
        t={t}
        filteredApplicants={filteredApplicants}
        applicants={applicants}
        trackMap={trackMap}
        getDocIcon={getDocIcon}
        getStatusBadge={handleStatusBadgeLocal}
        handleInspect={handleInspect}
      />

      <VerifikasiModal
        t={t}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        selectedStudent={selectedStudent}
        trackMap={trackMap}
        docLabelMap={docLabelMap}
        activeDocTab={activeDocTab}
        setActiveDocTab={setActiveDocTab}
        tempStatus={tempStatus}
        setTempStatus={setTempStatus}
        remarks={remarks}
        setRemarks={setRemarks}
        handleSaveVerification={handleSaveVerification}
        getDocIcon={getDocIcon}
      />
    </div>
  );
};

export default VerifikasiBerkas;