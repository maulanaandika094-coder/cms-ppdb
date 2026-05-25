import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  UserPlus, 
  FileCheck, 
  AlertCircle, 
  CheckCircle2,
  Clock,
  X
} from 'lucide-react';

const Notifications = ({ onClose, onViewAll }) => {
  const notifications = [
    {
      id: 1,
      type: 'new_applicant',
      title: 'Pendaftar Baru',
      message: 'Andini Putri telah mendaftar di jurusan TKJ.',
      time: '2 menit yang lalu',
      icon: UserPlus,
      color: 'bg-blue-500',
      unread: true
    },
    {
      id: 2,
      type: 'verification',
      title: 'Verifikasi Berkas',
      message: 'Berkas Budi Hartono perlu ditinjau ulang.',
      time: '1 jam yang lalu',
      icon: FileCheck,
      color: 'bg-emerald-500',
      unread: true
    },
    {
      id: 3,
      type: 'warning',
      title: 'Kuota Hampir Penuh',
      message: 'Kuota jurusan DKV tersisa 5 kursi.',
      time: '3 jam yang lalu',
      icon: AlertCircle,
      color: 'bg-orange-500',
      unread: false
    },
    {
      id: 4,
      type: 'success',
      title: 'Sistem Diperbarui',
      message: 'Pembaruan keamanan sistem berhasil diterapkan.',
      time: '5 jam yang lalu',
      icon: CheckCircle2,
      color: 'bg-indigo-500',
      unread: false
    }
  ];

  const handleViewAll = () => {
    onClose();
    if (onViewAll) onViewAll();
  };

  return (
    <div className="w-full max-w-[400px] bg-bg-card rounded-[32px] shadow-2xl border border-border overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-bg-soft/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
            <Bell size={20} />
          </div>
          <div>
            <h3 className="text-[16px] font-black text-text-main leading-tight">Notifikasi</h3>
            <p className="text-[11px] text-text-muted font-bold uppercase tracking-widest mt-0.5">Terbaru</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-soft text-text-muted transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* List */}
      <div className="max-h-[450px] overflow-y-auto custom-scrollbar">
        {notifications.length > 0 ? (
          <div className="flex flex-col">
            {notifications.map((notif, index) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={notif.id}
                className={`p-5 flex gap-4 border-b border-border last:border-0 hover:bg-bg-soft/50 transition-colors cursor-pointer relative group ${notif.unread ? 'bg-primary/5' : ''}`}
              >
                {notif.unread && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                )}
                
                <div className={`w-12 h-12 rounded-2xl ${notif.color} text-white flex items-center justify-center shrink-0 shadow-lg shadow-${notif.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                  <notif.icon size={22} />
                </div>
                
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-black text-text-main truncate">{notif.title}</span>
                    <div className="flex items-center gap-1 text-[10px] text-text-muted font-bold whitespace-nowrap">
                      <Clock size={10} />
                      {notif.time}
                    </div>
                  </div>
                  <p className="text-[12px] text-text-muted font-medium line-clamp-2 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center px-10">
            <div className="w-16 h-16 bg-bg-soft rounded-full flex items-center justify-center mb-4 text-text-muted/30">
              <Bell size={32} />
            </div>
            <p className="text-[14px] font-bold text-text-muted">Tidak ada notifikasi baru</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border bg-bg-soft/30">
        <button 
          onClick={handleViewAll}
          className="w-full py-3 text-[12px] font-black text-primary uppercase tracking-widest hover:bg-primary/5 rounded-xl transition-colors"
        >
          Lihat Semua Notifikasi
        </button>
      </div>
    </div>
  );
};

export default Notifications;
