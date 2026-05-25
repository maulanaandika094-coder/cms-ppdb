import React, { useState } from 'react';
import { Plus, Globe, Lock } from 'lucide-react';
import PengumumanList from './PengumumanList';
import PengumumanModal from './PengumumanModal';

const Pengumuman = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAnnCategory, setNewAnnCategory] = useState('Informasi');
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'Hasil Seleksi Administrasi Tahap 1',
      date: '15 Mei 2026',
      author: 'Panitia PPDB',
      type: 'Hasil Seleksi',
      status: 'Published',
      preview: 'Daftar nama siswa yang lolos seleksi administrasi tahap 1 kini dapat diunduh...'
    },
    {
      id: 2,
      title: 'Perpanjangan Masa Pendaftaran Jalur Zonasi',
      date: '12 Mei 2026',
      author: 'Admin Kesiswaan',
      type: 'Informasi',
      status: 'Published',
      preview: 'Berhubung dengan kendala teknis pada server pusat, masa pendaftaran diperpanjang...'
    },
    {
      id: 3,
      title: 'Alur Verifikasi Dokumen Tatap Muka',
      date: '10 Mei 2026',
      author: 'Admin IT',
      type: 'Peringatan',
      status: 'Draft',
      preview: 'Berikut adalah panduan lengkap bagi orang tua siswa yang ingin melakukan verifikasi...'
    }
  ]);

  const handleEdit = (ann) => {
    setEditingId(ann.id);
    setNewAnnTitle(ann.title);
    setNewAnnContent(ann.preview); // Note: in real app, we'd have a full content field
    setNewAnnCategory(ann.type);
    setIsModalOpen(true);
  };
  
  const handleDelete = (id) => {
    if(confirm('Apakah Anda yakin ingin menghapus pengumuman ini?')) {
      setAnnouncements(prev => prev.filter(ans => ans.id !== id));
    }
  };
  
  const handleSubmit = (e) => {
    if (!newAnnTitle.trim()) return alert('Judul pengumuman tidak boleh kosong');

    if (editingId) {
      setAnnouncements(prev => prev.map(ann => 
        ann.id === editingId 
        ? { ...ann, title: newAnnTitle, preview: newAnnContent, type: newAnnCategory }
        : ann
      ));
    } else {
      const newEntry = {
        id: Date.now(),
        title: newAnnTitle,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        author: 'Administrator',
        type: newAnnCategory,
        status: 'Published',
        preview: newAnnContent.substring(0, 100) + (newAnnContent.length > 100 ? '...' : '')
      };
      setAnnouncements([newEntry, ...announcements]);
    }

    setIsModalOpen(false);
    setNewAnnTitle('');
    setNewAnnContent('');
    setEditingId(null);
  };

  const getTypeStyle = (type) => {
    switch (type) {
      case 'Hasil Seleksi': return 'bg-emerald-500/10 text-emerald-500';
      case 'Informasi': return 'bg-blue-500/10 text-blue-500';
      case 'Peringatan': return 'bg-orange-500/10 text-orange-500';
      default: return 'bg-bg-soft text-text-muted';
    }
  };

  const activeCount = announcements.filter(a => a.status === 'Published').length;
  const draftCount = announcements.filter(a => a.status === 'Draft').length;

  const handleAction = (action, ann) => {
    alert(`${action}: "${ann.title}"`);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-[24px] font-extrabold text-text-main mb-1">Pengumuman & Publikasi</h1>
          <p className="text-text-muted text-[14px]">Kelola informasi yang akan ditampilkan kepada calon siswa dan orang tua</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setNewAnnTitle('');
            setNewAnnContent('');
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-[14px] shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all active:scale-95"
        >
          <Plus size={18} /> Buat Pengumuman Baru
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="px-4 py-2 bg-bg-card rounded-lg border border-border text-[13px] font-bold text-text-muted flex items-center gap-2">
            <Globe size={16} /> {activeCount} Aktif di Website
        </div>
        <div className="px-4 py-2 bg-bg-card rounded-lg border border-border text-[13px] font-bold text-text-muted flex items-center gap-2">
            <Lock size={16} /> {draftCount} Draft Tersimpan
        </div>
      </div>

      <PengumumanList 
        announcements={announcements}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        getTypeStyle={getTypeStyle}
        handleAction={handleAction}
      />

      <PengumumanModal 
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        newAnnCategory={newAnnCategory}
        setNewAnnCategory={setNewAnnCategory}
        newAnnTitle={newAnnTitle}
        setNewAnnTitle={setNewAnnTitle}
        newAnnContent={newAnnContent}
        setNewAnnContent={setNewAnnContent}
        editingId={editingId}
        setEditingId={setEditingId}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};

export default Pengumuman;
