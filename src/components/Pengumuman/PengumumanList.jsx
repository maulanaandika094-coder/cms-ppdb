import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, 
  Calendar, 
  Globe, 
  Lock, 
  Trash2, 
  Edit3, 
  MoreVertical,
  BellRing
} from 'lucide-react';

const PengumumanList = ({ announcements, handleEdit, handleDelete, getTypeStyle, handleAction }) => {
  const [showMenuId, setShowMenuId] = useState(null);

  const onAction = (text, item) => {
    setShowMenuId(null);
    handleAction(text, item);
  };

  return (
    <div className="grid grid-cols-1 gap-4">
      {announcements.map((item) => (
        <motion.div 
          key={item.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-bg-card p-6 rounded-[22px] shadow-sm border border-border hover:border-primary/10 transition-all flex items-center justify-between group relative"
        >
          <div className="flex items-start gap-5 flex-1 cursor-pointer">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${getTypeStyle(item.type).split(' ')[0]}`}>
               <Megaphone size={22} className={getTypeStyle(item.type).split(' ')[1]} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getTypeStyle(item.type)}`}>
                  {item.type}
                </span>
                <span className="text-[12px] text-text-muted font-medium flex items-center gap-1.5">
                  <Calendar size={14} /> {item.date}
                </span>
                {item.status === 'Draft' && (
                  <span className="bg-bg-soft text-text-muted px-2 py-0.5 rounded-full text-[10px] font-bold">DRAFT</span>
                )}
              </div>
              <h3 className="text-[16px] font-bold text-text-main mb-1.5 group-hover:text-primary transition-colors tracking-tight">
                {item.title}
              </h3>
              <p className="text-[13px] text-text-muted line-clamp-1 font-medium max-w-2xl">
                {item.preview}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-4 relative">
            <button 
              onClick={() => handleEdit(item)}
              className="p-2.5 bg-bg-soft text-text-muted rounded-lg hover:text-primary hover:bg-primary/5 transition-all active:scale-90"
            >
              <Edit3 size={18} />
            </button>
            <button 
              onClick={() => handleDelete(item.id)}
              className="p-2.5 bg-bg-soft text-text-muted rounded-lg hover:text-rose-500 hover:bg-rose-500/10 transition-all active:scale-90"
            >
              <Trash2 size={18} />
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowMenuId(showMenuId === item.id ? null : item.id)}
                className={`p-2.5 rounded-lg transition-all active:scale-90 ${showMenuId === item.id ? 'bg-primary text-white shadow-md' : 'bg-bg-soft text-text-muted hover:bg-border'}`}
              >
                <MoreVertical size={18} />
              </button>

              <AnimatePresence>
                {showMenuId === item.id && (
                  <>
                    <div className="fixed inset-0 z-[60]" onClick={() => setShowMenuId(null)} />
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute right-0 top-12 w-48 bg-bg-card rounded-2xl shadow-xl border border-border py-2 z-[70] overflow-hidden"
                    >
                      {[
                        { icon: BellRing, text: 'Pin ke Atas', color: 'text-blue-500' },
                        { icon: Globe, text: 'Bagikan ke Sosmed', color: 'text-indigo-500' },
                        { icon: Lock, text: 'Arsipkan', color: 'text-text-muted' },
                        { icon: Trash2, text: 'Hapus Permanen', color: 'text-rose-500' }
                      ].map((action, idx) => (
                        <button 
                          key={idx}
                          onClick={() => action.text === 'Hapus Permanen' ? handleDelete(item.id) : onAction(action.text, item)}
                          className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-bg-soft text-[13px] font-bold text-text-main transition-colors group"
                        >
                          <action.icon size={16} className={`${action.color} group-hover:scale-110 transition-transform`} />
                          {action.text}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PengumumanList;
