import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const LogoutModal = ({ isOpen, onConfirm, onCancel }) => {
  const { t } = useLanguage();
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-bg-card w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl shadow-rose-500/10 p-10 text-center"
          >
            <div className="w-20 h-20 bg-rose-500/10 rounded-3xl flex items-center justify-center text-rose-500 mx-auto mb-6 shadow-sm">
               <LogOut size={36} />
            </div>
            <h3 className="text-[20px] font-black text-text-main mb-2">{t('yakinKeluar')}</h3>
            <p className="text-[14px] text-text-muted font-medium mb-8">{t('pesanKeluar')}</p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={onConfirm}
                className="w-full py-4 bg-rose-600 text-white rounded-2xl text-[14px] font-black shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all active:scale-95"
              >
                {t('yaKeluar')}
              </button>
              <button 
                onClick={onCancel}
                className="w-full py-4 bg-bg-soft text-text-muted rounded-2xl text-[14px] font-black hover:bg-bg-card transition-all active:scale-95 border border-border"
              >
                {t('batal')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LogoutModal;
