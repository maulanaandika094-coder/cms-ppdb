import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  Search, 
  Filter, 
  Trash2, 
  CheckCheck,
  UserPlus,
  FileCheck,
  AlertCircle,
  CheckCircle2,
  Clock,
  MoreVertical,
  X
} from 'lucide-react';

const AllNotifications = () => {
  const initialNotifications = [
    {
      id: 1,
      type: 'new_applicant',
      title: 'Pendaftar Baru',
      message: 'Andini Putri telah mendaftar di jurusan TKJ. Segera verifikasi berkas pendaftarannya.',
      time: '2 menit yang lalu',
      date: '21 April 2026',
      icon: UserPlus,
      color: 'bg-blue-500',
      unread: true,
      important: true
    },
    {
      id: 2,
      type: 'verification',
      title: 'Verifikasi Berkas',
      message: 'Berkas Budi Hartono perlu ditinjau ulang karena foto ijazah yang diunggah kurang jelas.',
      time: '1 jam yang lalu',
      date: '21 April 2026',
      icon: FileCheck,
      color: 'bg-emerald-500',
      unread: true,
      important: false
    },
    {
      id: 3,
      type: 'warning',
      title: 'Kuota Hampir Penuh',
      message: 'Kuota jurusan DKV tersisa 5 kursi dari total 36 kursi tersedia.',
      time: '3 jam yang lalu',
      date: '21 April 2026',
      icon: AlertCircle,
      color: 'bg-orange-500',
      unread: false,
      important: true
    },
    {
      id: 4,
      type: 'success',
      title: 'Sistem Diperbarui',
      message: 'Pembaruan keamanan sistem versi 2.4.1 berhasil diterapkan secara otomatis.',
      time: '5 jam yang lalu',
      date: '21 April 2026',
      icon: CheckCircle2,
      color: 'bg-indigo-500',
      unread: false,
      important: false
    },
    {
      id: 5,
      type: 'verification',
      title: 'Persetujuan Berkas',
      message: 'Berkas pendaftaran Rian Syahputra telah disetujui sepenuhnya oleh Tim Verifikator.',
      time: 'Kemarin',
      date: '20 April 2026',
      icon: CheckCircle2,
      color: 'bg-emerald-500',
      unread: false,
      important: false
    }
  ];

  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const handleDeleteAll = () => {
    if (window.confirm('Hapus semua notifikasi?')) {
      setNotifications([]);
    }
  };

  const handleMarkRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const handleDeleteOne = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === 'Belum Dibaca') return matchesSearch && n.unread;
    if (activeFilter === 'Penting') return matchesSearch && n.important;
    return matchesSearch;
  });

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-[24px] font-black text-text-main mb-1">Semua Notifikasi</h1>
          <p className="text-text-muted text-[14px]">Pantau seluruh aktivitas dan pemberitahuan sistem Anda.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleMarkAllRead}
            className="flex items-center gap-2 px-4 py-2.5 bg-bg-card border border-border text-text-muted rounded-xl font-bold text-[13px] hover:text-primary transition-all active:scale-95"
          >
            <CheckCheck size={18} />
            Tandai Semua Dibaca
          </button>
          <button 
            onClick={handleDeleteAll}
            className="flex items-center gap-2 px-4 py-2.5 bg-rose-500/10 text-rose-500 rounded-xl font-bold text-[13px] hover:bg-rose-500 hover:text-white transition-all active:scale-95"
          >
            <Trash2 size={18} />
            Hapus Semua
          </button>
        </div>
      </div>

      <div className="bg-bg-card rounded-[32px] border border-border shadow-sm overflow-hidden min-h-[400px] flex flex-col">
        {/* Filters Header */}
        <div className="px-8 py-5 border-b border-border bg-bg-soft/30 flex items-center justify-between">
          <div className="flex gap-4">
            {['Semua', 'Belum Dibaca', 'Penting'].map((tab) => (
              <button 
                key={tab} 
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-xl text-[13px] font-black transition-all ${activeFilter === tab ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:text-text-main hover:bg-bg-soft'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
              <input 
                id="search-notifications"
                name="searchNotifications"
                type="text" 
                placeholder="Cari notifikasi..." 
                aria-label="Cari notifikasi"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-bg-soft border border-border rounded-xl text-[13px] font-medium outline-none focus:border-primary w-[240px] transition-all focus:w-[300px]"
              />
            </div>
            <button className="w-10 h-10 flex items-center justify-center bg-bg-soft border border-border rounded-xl text-text-muted hover:text-text-main">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 flex flex-col">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={notif.id}
                  className={`px-8 py-6 flex gap-6 border-b border-border last:border-0 hover:bg-bg-soft/20 transition-all group relative ${notif.unread ? 'bg-primary/[0.02]' : ''}`}
                >
                  {notif.unread && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
                  )}
                  
                  <div className={`w-14 h-14 rounded-[20px] ${notif.color} text-white flex items-center justify-center shrink-0 shadow-lg shadow-gray-500/10 group-hover:scale-105 transition-transform`}>
                    <notif.icon size={28} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center gap-3">
                        <h4 className={`text-[16px] font-black ${notif.unread ? 'text-text-main' : 'text-text-main/80'}`}>{notif.title}</h4>
                        {notif.important && (
                          <span className="px-2 py-0.5 bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase rounded-md">Penting</span>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[12px] text-text-muted font-bold flex items-center gap-1.5 whitespace-nowrap">
                          <Clock size={14} />
                          {notif.time}
                        </span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleDeleteOne(notif.id)}
                            className="text-text-muted hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <p className="text-[14px] text-text-muted font-medium max-w-4xl leading-relaxed">
                      {notif.message}
                    </p>
                    
                    {notif.unread && (
                      <div className="mt-4">
                        <button 
                          onClick={() => handleMarkRead(notif.id)}
                          className="px-4 py-2 bg-primary text-white text-[11px] font-black rounded-xl hover:bg-blue-600 shadow-lg shadow-primary/20 transition-all uppercase tracking-wider active:scale-95"
                        >
                          Tandai Sudah Dibaca
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-24 flex flex-col items-center justify-center text-center px-10"
              >
                <div className="w-20 h-20 bg-bg-soft rounded-full flex items-center justify-center mb-6 text-text-muted/20">
                  <Bell size={40} />
                </div>
                <h3 className="text-lg font-black text-text-main mb-2">Tidak ada notifikasi</h3>
                <p className="text-[14px] text-text-muted font-medium max-w-[300px]">
                  {searchQuery ? `Tidak ada notifikasi yang cocok dengan kata kunci "${searchQuery}"` : 'Wah, kotak masuk Anda sedang bersih!'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Info */}
        {filteredNotifications.length > 0 && (
          <div className="p-6 text-center bg-bg-soft/10 border-t border-border">
            <p className="text-[12px] text-text-muted font-bold">
              Menampilkan {filteredNotifications.length} dari {notifications.length} notifikasi
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllNotifications;
