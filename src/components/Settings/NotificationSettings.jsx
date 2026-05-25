import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const NotificationSettings = () => {
  const { t } = useLanguage();

  const notificationOptions = [
    { title: t('notif1Title'), desc: t('notif1Desc') },
    { title: t('notif2Title'), desc: t('notif2Desc') },
    { title: t('notif3Title'), desc: t('notif3Desc') },
    { title: t('notif4Title'), desc: t('notif4Desc') }
  ];

  return (
    <div className="space-y-10">
      <div>
        <h3 className="text-lg font-black text-text-main mb-6">Preferensi Notifikasi</h3>
        <div className="space-y-4">
          {notificationOptions.map((item, i) => (
            <div key={i} className="flex items-center justify-between py-6 border-b border-border last:border-0 hover:px-4 hover:bg-bg-soft rounded-2xl transition-all cursor-pointer group">
               <div>
                  <p className="text-[14px] font-black text-text-main group-hover:text-primary transition-colors">{item.title}</p>
                  <p className="text-[12px] text-text-muted font-medium mt-1">{item.desc}</p>
               </div>
               <div className="w-11 h-6 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
