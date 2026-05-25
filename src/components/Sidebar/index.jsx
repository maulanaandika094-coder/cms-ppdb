import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  User,
  FileText, 
  GitBranch, 
  BarChart3, 
  Megaphone, 
  Settings2, 
  HelpCircle,
  LogOut,
  Settings as SettingsIcon,
  Trophy,
  ChevronDown,
  Calendar
} from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import logoSmk from '../../assets/logo-smk.png';

const Sidebar = ({ activeTab, onTabChange, isCollapsed }) => {
  const { t } = useLanguage();

  const [siswaPendaftarOpen, setSiswaPendaftarOpen] = React.useState(false);
  const [inputRaporOpen, setInputRaporOpen] = React.useState(false);
  const [inputTesOpen, setInputTesOpen] = React.useState(false);

  React.useEffect(() => {
    if (activeTab.startsWith('nilai-raport-') || activeTab === 'nilai-raport') {
      setInputRaporOpen(true);
    }
    if (activeTab.startsWith('nilai-tes-') || activeTab === 'nilai-tes') {
      setInputTesOpen(true);
    }
    if (activeTab.startsWith('siswa-pendaftar-') || activeTab === 'siswa-pendaftar') {
      setSiswaPendaftarOpen(true);
    }
  }, [activeTab]);

  const groups = [
    {
      id: 'main',
      title: null,
      items: [
        { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard') }
      ]
    },
    {
      id: 'data-siswa',
      title: 'DATA SISWA',
      items: [
        { id: 'siswa-pendaftar', icon: Users, label: t('siswaPendaftar'), hasDropdown: true }
      ]
    },
    {
      id: 'verifikasi-seleksi',
      title: 'VERIFIKASI & SELEKSI',
      items: [
        { id: 'verifikasi', icon: FileText, label: t('verifikasiBerkas') },
        { id: 'jalur', icon: GitBranch, label: t('jurusan') }
      ]
    },
    {
      id: 'penilaian',
      title: 'PENILAIAN',
      items: [
        { id: 'nilai-raport', icon: Calendar, label: 'Input Rapor', hasDropdown: true },
        { id: 'nilai-tes', icon: Trophy, label: 'Input Nilai Tes', hasDropdown: true }
      ]
    },
    {
      id: 'laporan',
      title: 'LAPORAN',
      items: [
        { id: 'laporan', icon: BarChart3, label: t('laporanStatistik') },
        { id: 'pengumuman', icon: Megaphone, label: t('pengumuman') },
        { id: 'pengaturan', icon: Settings2, label: t('pengaturanKuota') },
        { id: 'settings', icon: SettingsIcon, label: t('pengaturanAkun') }
      ]
    }
  ];

  return (
    <motion.div
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="bg-white h-screen flex flex-col border-r border-slate-100 shadow-[2px_0_12px_rgba(0,0,0,0.02)] z-40 relative flex-shrink-0 overflow-hidden"
    >

      {/* LOGO */}
      <div className={`flex items-center mb-6 px-4 pt-8 ${isCollapsed ? 'justify-center' : 'justify-between px-8'}`}>
        
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <img
                src={logoSmk}
                alt="Logo SMK"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-navy font-black text-sm tracking-tight leading-tight">
                SMKN 1 SIMPANG
              </span>
              <span className="text-navy font-black text-sm tracking-tight leading-tight">
                PEMATANG
              </span>
            </div>
          </motion.div>
        )}

        {isCollapsed && (
          <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
            <img
              src={logoSmk}
              alt="Logo SMK"
              className="w-full h-full object-contain"
            />
          </div>
        )}
      </div>

      {/* MENU */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto overflow-x-hidden custom-scrollbar px-4 pb-6">
        <nav>
          <ul className="flex flex-col gap-1.5">

            {groups.map((group) => (
              <React.Fragment key={group.id}>

                {group.title && !isCollapsed && (
                  <div className="text-[10px] text-slate-500 font-extrabold tracking-widest px-5 mt-5 mb-2 uppercase">
                    {group.title}
                  </div>
                )}

                {group.items.map((item) => {

                  const isActiveNode =
                    activeTab === item.id ||
                    (item.hasDropdown && activeTab.startsWith(item.id + '-'));

                  return (
                    <li key={item.id} className="relative flex flex-col gap-1">

                      {/* MAIN BUTTON */}
                      <button
                        onClick={() => {

                          if (item.hasDropdown) {

                            if (!isCollapsed) {

                              if (item.id === 'siswa-pendaftar') {
                                setSiswaPendaftarOpen(!siswaPendaftarOpen);
                              }

                              if (item.id === 'nilai-raport') {
                                setInputRaporOpen(!inputRaporOpen);
                              }

                              if (item.id === 'nilai-tes') {
                                setInputTesOpen(!inputTesOpen);
                              }
                            }

                            if (item.id === 'nilai-raport') {
                              onTabChange('nilai-raport-sudah');
                            } else if (item.id === 'nilai-tes') {
                              onTabChange('nilai-tes-sudah');
                            } else {
                              onTabChange(item.id);
                            }

                          } else {
                            onTabChange(item.id);
                          }
                        }}

                        title={isCollapsed ? item.label : ''}

                        className={`w-full flex items-center justify-between py-3 rounded-2xl transition-all duration-300 group relative ${
                          isCollapsed ? 'justify-center px-2' : 'px-5'
                        } ${
                          isActiveNode && !item.hasDropdown
                            ? 'bg-gradient-to-r from-[#4F6BF5] to-[#7B5CF5] text-white shadow-lg shadow-indigo-600/20'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >

                        <div className="flex items-center gap-4">

                          <item.icon
                            size={18}
                            className={`flex-shrink-0 transition-colors ${
                              isActiveNode && !item.hasDropdown
                                ? 'text-white'
                                : 'text-slate-400 group-hover:text-slate-600'
                            }`}
                          />

                          <AnimatePresence initial={false}>
                            {!isCollapsed && (
                              <motion.span
                                key="label"
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: 'auto' }}
                                exit={{ opacity: 0, width: 0 }}
                                transition={{ duration: 0.2 }}
                                className={`text-[13px] tracking-tight whitespace-nowrap overflow-hidden ${
                                  isActiveNode && !item.hasDropdown
                                    ? 'font-black text-white'
                                    : 'font-extrabold text-slate-600 group-hover:text-slate-900'
                                }`}
                              >
                                {item.label}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>

                        {!isCollapsed && item.hasDropdown && (
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-300 ${
                              (
                                (item.id === 'siswa-pendaftar' && siswaPendaftarOpen) ||
                                (item.id === 'nilai-raport' && inputRaporOpen) ||
                                (item.id === 'nilai-tes' && inputTesOpen)
                              )
                                ? 'rotate-180 text-primary'
                                : 'text-slate-400'
                            }`}
                          />
                        )}

                      </button>

                      {/* DROPDOWN SISWA */}
                      <AnimatePresence>

                        {item.hasDropdown &&
                          item.id === 'siswa-pendaftar' &&
                          siswaPendaftarOpen &&
                          !isCollapsed && (

                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col gap-1 pl-[20px] pr-4 mt-1 border-l-2 border-slate-100 ml-4"
                          >

                            <button
                              onClick={() => onTabChange('siswa-pendaftar-tkj')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'siswa-pendaftar-tkj'
                                  ? 'text-primary bg-primary-soft'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <User size={14} />
                              Jurusan TKJ
                            </button>

                            <button
                              onClick={() => onTabChange('siswa-pendaftar-akuntansi')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'siswa-pendaftar-akuntansi'
                                  ? 'text-primary bg-primary-soft'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <User size={14} />
                              Jurusan Akuntansi
                            </button>

                            <button
                              onClick={() => onTabChange('siswa-pendaftar-atp')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'siswa-pendaftar-atp'
                                  ? 'text-primary bg-primary-soft'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <User size={14} />
                              Jurusan ATP
                            </button>

                            <button
                              onClick={() => onTabChange('siswa-pendaftar-DKV')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'siswa-pendaftar-DKV'
                                  ? 'text-primary bg-primary-soft'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <User size={14} />
                              Jurusan DKV
                            </button>

                            <button
                              onClick={() => onTabChange('siswa-pendaftar-TKR')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'siswa-pendaftar-TKR'
                                  ? 'text-primary bg-primary-soft'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                              }`}
                            >
                              <User size={14} />
                              Jurusan TKR
                            </button>

                          </motion.div>
                        )}

                      </AnimatePresence>

                      {/* DROPDOWN INPUT RAPOR */}
                      <AnimatePresence>

                        {item.hasDropdown &&
                          item.id === 'nilai-raport' &&
                          inputRaporOpen &&
                          !isCollapsed && (

                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col gap-1 pl-[20px] pr-4 mt-1 border-l-2 border-slate-100 ml-4"
                          >

                            <button
                              onClick={() => onTabChange('nilai-raport-sudah')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'nilai-raport-sudah'
                                  ? 'text-primary bg-primary-soft font-bold'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                              }`}
                            >
                              <User size={14} />
                              Sudah di input
                            </button>

                            <button
                              onClick={() => onTabChange('nilai-raport-belum')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'nilai-raport-belum'
                                  ? 'text-primary bg-primary-soft font-bold'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                              }`}
                            >
                              <User size={14} />
                              Belum di input
                            </button>

                          </motion.div>
                        )}

                      </AnimatePresence>

                      {/* DROPDOWN INPUT NILAI TES */}
                      <AnimatePresence>

                        {item.hasDropdown &&
                          item.id === 'nilai-tes' &&
                          inputTesOpen &&
                          !isCollapsed && (

                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col gap-1 pl-[20px] pr-4 mt-1 border-l-2 border-slate-100 ml-4"
                          >

                            <button
                              onClick={() => onTabChange('nilai-tes-sudah')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'nilai-tes-sudah'
                                  ? 'text-primary bg-primary-soft font-bold'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                              }`}
                            >
                              <User size={14} />
                              Sudah di input
                            </button>

                            <button
                              onClick={() => onTabChange('nilai-tes-belum')}
                              className={`w-full flex items-center gap-2 text-left py-2.5 text-[12px] font-bold rounded-xl px-4 transition-colors ${
                                activeTab === 'nilai-tes-belum'
                                  ? 'text-primary bg-primary-soft font-bold'
                                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold'
                              }`}
                            >
                              <User size={14} />
                              Belum di input
                            </button>

                          </motion.div>
                        )}

                      </AnimatePresence>

                    </li>
                  );
                })}
              </React.Fragment>
            ))}

          </ul>
        </nav>
      </div>

      {/* FOOTER */}
      <nav className={`mt-auto pt-4 border-t border-slate-100 ${isCollapsed ? 'px-2' : 'px-4'}`}>
        <ul className="flex flex-col gap-1.5 pb-2">

          <li>
            <button
              onClick={() => onTabChange('bantuan')}
              title={isCollapsed ? t('bantuan') : ''}
              className={`w-full flex items-center gap-4 py-3 rounded-2xl transition-all group ${
                isCollapsed ? 'justify-center px-2' : 'px-5'
              } ${
                activeTab === 'bantuan'
                  ? 'bg-gradient-to-r from-[#4F6BF5] to-[#7B5CF5] text-white'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <HelpCircle size={18} />
              {!isCollapsed && (
                <span className="font-extrabold text-[13px]">
                  {t('bantuan')}
                </span>
              )}
            </button>
          </li>

          <li>
            <button
              onClick={() => onTabChange('logout')}
              title={isCollapsed ? t('keluar') : ''}
              className={`w-full flex items-center gap-4 py-3 rounded-2xl text-rose-600 hover:bg-rose-50 transition-all group ${
                isCollapsed ? 'justify-center px-2' : 'px-5'
              }`}
            >
              <LogOut size={18} />
              {!isCollapsed && (
                <span className="font-extrabold text-[13px]">
                  {t('keluar')}
                </span>
              )}
            </button>
          </li>

        </ul>
      </nav>

    </motion.div>
  );
};

export default Sidebar;