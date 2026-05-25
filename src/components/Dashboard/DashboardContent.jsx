import React from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, Trophy, BarChart3, Megaphone } from 'lucide-react';
import Sidebar from '../Sidebar';
import StatsOverview from './StatsOverview';
import DataVisuals from './DataVisuals';
import ApplicantTable from './ApplicantTable';
import { 
  JurusanTKJ, 
  JurusanAkuntansi, 
  JurusanATP, 
  JurusanDKV, 
  JurusanTKR,
} from '../SiswaPendaftar';
import SiswaBase from '../SiswaPendaftar/SiswaBase';
import VerifikasiBerkas from '../VerifikasiBerkas';
import Jurusan from '../Jurusan';
import LaporanStatistik from '../LaporanStatistik';
import Pengumuman from '../Pengumuman';
import PengaturanKuota from '../PengaturanKuota';
import NilaiSiswa from '../NilaiSiswa';
import Settings from '../Settings';
import Help from '../Help';
import AllNotifications from '../Notifications/AllNotifications';
import DashboardHeader from '../layout/DashboardHeader';
import LogoutModal from '../layout/LogoutModal';

const DashboardContent = ({ 
  activeTab, 
  handleTabChange, 
  userProfile, 
  setUserProfile, 
  setShowLogoutModal,
  showLogoutModal,
  handleLogout,
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  applicants,
  setApplicants
}) => {
  return (
    <div className="w-full min-h-screen bg-bg-app flex">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(prev => !prev)}
      />
      <main className="flex-1 flex flex-col h-screen overflow-y-auto overflow-x-hidden min-w-0">
        <DashboardHeader 
          activeTab={activeTab}
          onTabChange={handleTabChange} 
          onLogout={() => setShowLogoutModal(true)} 
          userProfile={userProfile}
          onToggleSidebar={() => setIsSidebarCollapsed(prev => !prev)}
        />
        <motion.div 
          className="px-10 pt-10 pb-10" 
          key={activeTab}
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.3 }}
        >
          {applicants === null ? (
            <div className="flex flex-col items-center justify-center p-24 gap-4 bg-bg-card rounded-[30px] border border-border shadow-sm">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
              <p className="text-[14px] font-bold tracking-wide text-text-muted animate-pulse">Menghubungkan ke Database & Memuat Data Siswa...</p>
            </div>
          ) : activeTab === 'dashboard' ? (
            <>
              {/* Welcome Banner Card */}
              <div className="mb-10 p-10 bg-gradient-to-r from-[#eff6ff] via-[#eff6ff] to-[#dbeafe] rounded-[30px] flex items-center justify-between border border-blue-50/50 shadow-sm relative overflow-hidden animate-in fade-in duration-700">
                <div className="max-w-[60%] flex flex-col justify-center">
                  <h1 className="text-3xl font-black text-text-main tracking-tight leading-tight">
                    Selamat Datang Kembali,<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 font-extrabold">{userProfile.name}</span>! 👋
                  </h1>
                  <p className="text-slate-500 font-bold mt-3 leading-relaxed text-[14px]">
                    Berikut adalah ringkasan data pendaftaran siswa hari ini,<br />
                    {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}.
                  </p>
                </div>
                {/* Vector School Building illustration */}
                <div className="flex-shrink-0 relative">
                  <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[360px] h-auto select-none pointer-events-none hidden md:block">
                    {/* Clouds */}
                    <path d="M40 30 C45 22, 58 22, 63 30 C68 28, 77 32, 75 38 C75 43, 40 43, 40 38 Z" fill="#ffffff" opacity="0.7" />
                    <path d="M320 40 C325 32, 338 32, 343 40 C348 38, 357 42, 355 48 C355 53, 320 53, 320 48 Z" fill="#ffffff" opacity="0.7" />
                    <path d="M230 20 C234 14, 245 14, 249 20 C253 18, 260 21, 258 27 C258 32, 230 32, 230 27 Z" fill="#ffffff" opacity="0.4" />
                    
                    {/* Sun/Glow */}
                    <circle cx="280" cy="50" r="30" fill="#f59e0b" opacity="0.1" />
                    
                    {/* School Building */}
                    {/* Base/Stairs */}
                    <rect x="100" y="145" width="200" height="8" rx="2" fill="#94a3b8" />
                    <rect x="110" y="140" width="180" height="5" rx="2" fill="#cbd5e1" />
                    <rect x="120" y="135" width="160" height="5" rx="1" fill="#e2e8f0" />
                    
                    {/* Main Wing Left & Right */}
                    <rect x="115" y="85" width="50" height="50" rx="4" fill="#3b82f6" />
                    <rect x="235" y="85" width="50" height="50" rx="4" fill="#3b82f6" />
                    
                    {/* Wings Connectors */}
                    <rect x="165" y="95" width="70" height="40" fill="#2563eb" />
                    
                    {/* Center Main Tower */}
                    <rect x="175" y="70" width="50" height="65" rx="4" fill="#1d4ed8" />
                    
                    {/* Pediment (Triangle roof) */}
                    <polygon points="170,70 200,45 230,70" fill="#f59e0b" />
                    
                    {/* Center Door */}
                    <rect x="190" y="105" width="20" height="30" rx="2" fill="#eff6ff" />
                    
                    {/* Windows - Wings */}
                    {/* Left Wing */}
                    <rect x="123" y="93" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="139" y="93" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="123" y="115" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="139" y="115" width="10" height="15" rx="2" fill="#eff6ff" />
                    {/* Right Wing */}
                    <rect x="243" y="93" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="259" y="93" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="243" y="115" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="259" y="115" width="10" height="15" rx="2" fill="#eff6ff" />
                    
                    {/* Windows - Connectors */}
                    <rect x="172" y="100" width="8" height="12" rx="1" fill="#eff6ff" opacity="0.8" />
                    <rect x="220" y="100" width="8" height="12" rx="1" fill="#eff6ff" opacity="0.8" />
                    
                    {/* Windows - Main Tower */}
                    <rect x="183" y="77" width="10" height="15" rx="2" fill="#eff6ff" />
                    <rect x="207" y="77" width="10" height="15" rx="2" fill="#eff6ff" />
                    
                    {/* Flag pole and flag */}
                    <line x1="200" y1="45" x2="200" y2="15" stroke="#64748b" strokeWidth="2.5" />
                    <polygon points="200,15 222,22 200,29" fill="#f97316" />
                    
                    {/* Trees on the sides */}
                    <circle cx="95" cy="125" r="15" fill="#10b981" />
                    <rect x="93" y="125" width="4" height="20" fill="#78350f" />
                    <circle cx="85" cy="130" r="10" fill="#059669" />
                    <rect x="83" y="130" width="3" height="15" fill="#78350f" />
                    
                    <circle cx="305" cy="125" r="15" fill="#10b981" />
                    <rect x="303" y="125" width="4" height="20" fill="#78350f" />
                    <circle cx="315" cy="130" r="10" fill="#059669" />
                    <rect x="313" y="130" width="3" height="15" fill="#78350f" />
                  </svg>
                </div>
              </div>

              <StatsOverview applicants={applicants} />
              <DataVisuals applicants={applicants} />
              
              {/* Akses Cepat */}
              <div className="mt-4 animate-in fade-in slide-in-from-bottom duration-700">
                <h3 className="text-[16px] font-extrabold text-text-main tracking-tight mb-4 font-sans">Akses Cepat</h3>
                <div className="grid grid-cols-5 gap-6">
                  {/* Card 1: Siswa Pendaftar */}
                  <div 
                    onClick={() => handleTabChange('siswa-pendaftar')}
                    className="p-5 rounded-[22px] bg-[#eff6ff] border border-blue-100/60 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-pointer group flex flex-col gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm group-hover:scale-105 transition-transform">
                      <Users size={18} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-extrabold text-blue-600 font-sans">Siswa Pendaftar</h4>
                      <p className="text-[10px] text-slate-500 font-bold mt-1 font-sans">Lihat semua pendaftar</p>
                    </div>
                  </div>

                  {/* Card 2: Verifikasi Berkas */}
                  <div 
                    onClick={() => handleTabChange('verifikasi')}
                    className="p-5 rounded-[22px] bg-[#f0fdf4] border border-green-100/60 hover:border-green-300 hover:shadow-xl hover:shadow-green-500/5 transition-all cursor-pointer group flex flex-col gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-green-600 shadow-sm group-hover:scale-105 transition-transform">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-extrabold text-green-600 font-sans">Verifikasi Berkas</h4>
                      <p className="text-[10px] text-slate-500 font-bold mt-1 font-sans">Periksa berkas masuk</p>
                    </div>
                  </div>

                  {/* Card 3: Input Nilai */}
                  <div 
                    onClick={() => handleTabChange('nilai')}
                    className="p-5 rounded-[22px] bg-[#fff7ed] border border-orange-100/60 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 transition-all cursor-pointer group flex flex-col gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-orange-500 shadow-sm group-hover:scale-105 transition-transform">
                      <Trophy size={18} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-extrabold text-orange-500 font-sans">Input Nilai</h4>
                      <p className="text-[10px] text-slate-500 font-bold mt-1 font-sans">Kelola nilai siswa</p>
                    </div>
                  </div>

                  {/* Card 4: Laporan & Statistik */}
                  <div 
                    onClick={() => handleTabChange('laporan')}
                    className="p-5 rounded-[22px] bg-[#faf5ff] border border-purple-100/60 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/5 transition-all cursor-pointer group flex flex-col gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-purple-600 shadow-sm group-hover:scale-105 transition-transform">
                      <BarChart3 size={18} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-extrabold text-purple-600 font-sans">Laporan & Statistik</h4>
                      <p className="text-[10px] text-slate-500 font-bold mt-1 font-sans">Lihat laporan lengkap</p>
                    </div>
                  </div>

                  {/* Card 5: Pengumuman */}
                  <div 
                    onClick={() => handleTabChange('pengumuman')}
                    className="p-5 rounded-[22px] bg-[#fff1f2] border border-rose-100/60 hover:border-rose-300 hover:shadow-xl hover:shadow-rose-500/5 transition-all cursor-pointer group flex flex-col gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-rose-500 shadow-sm group-hover:scale-105 transition-transform">
                      <Megaphone size={18} />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-extrabold text-rose-500 font-sans">Pengumuman</h4>
                      <p className="text-[10px] text-slate-500 font-bold mt-1 font-sans">Buat pengumuman baru</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'siswa-pendaftar' ? (
            <SiswaBase derivedTrack="Semua Jalur" applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'siswa-pendaftar-tkj' ? (
            <JurusanTKJ applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'siswa-pendaftar-akuntansi' ? (
            <JurusanAkuntansi applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'siswa-pendaftar-atp' ? (
            <JurusanATP applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'siswa-pendaftar-DKV' ? (
            <JurusanDKV applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'siswa-pendaftar-TKR' ? (
            <JurusanTKR applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'verifikasi' ? (
            <VerifikasiBerkas applicants={applicants} setApplicants={setApplicants} />
          ) : activeTab === 'jalur' ? (
            <Jurusan />
          ) : activeTab === 'laporan' ? (
            <LaporanStatistik />
          ) : activeTab === 'pengumuman' ? (
            <Pengumuman />
          ) : activeTab === 'pengaturan' ? (
            <PengaturanKuota />
          ) : activeTab === 'nilai' || activeTab.startsWith('nilai-raport') || activeTab.startsWith('nilai-tes') ? (
            <NilaiSiswa applicants={applicants} setApplicants={setApplicants} activeTab={activeTab} />
          ) : activeTab === 'settings' ? (
            <Settings 
              userProfile={userProfile} 
              setUserProfile={setUserProfile} 
            />
          ) : activeTab === 'bantuan' ? (
            <Help />
          ) : activeTab === 'all-notifications' ? (
            <AllNotifications />
          ) : (
            <div className="p-10 text-center text-text-muted">
              <h3 className="text-xl font-semibold">Halaman {activeTab} sedang dalam pengembangan.</h3>
            </div>
          )}
        </motion.div>
      </main>

      <LogoutModal 
        isOpen={showLogoutModal} 
        onConfirm={handleLogout} 
        onCancel={() => setShowLogoutModal(false)} 
      />
    </div>
  );
};

export default DashboardContent;
