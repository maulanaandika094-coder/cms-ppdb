import React from 'react';
import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  MessageCircle, 
  Mail, 
  Phone, 
  BookOpen, 
  FileQuestion, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Help = () => {
  const { t } = useLanguage();

  const dashboardFeatures = [
    {
      title: 'Statistik & Ringkasan',
      desc: 'Melihat jumlah total pendaftar, grafik tren harian, dan distribusi pendaftar per jurusan secara real-time.',
      icon: '📊'
    },
    {
      title: 'Manajemen Pendaftar',
      desc: 'Melihat daftar lengkap siswa yang mendaftar, detail data pribadi, serta status kelulusan mereka.',
      icon: '👥'
    },
    {
      title: 'Verifikasi Berkas',
      desc: 'Tempat untuk memeriksa keaslian dokumen siswa (Ijazah, KK, Akta) dan memberikan status persetujuan.',
      icon: '📁'
    },
    {
      title: 'Pengaturan Kuota',
      desc: 'Mengatur jumlah daya tampung maksimal untuk masing-masing jurusan di SMKN 1 Simpang Pematang.',
      icon: '⚙️'
    },
    {
      title: 'Pengumuman',
      desc: 'Membuat dan mempublikasikan informasi penting atau hasil seleksi kepada calon siswa.',
      icon: '📢'
    },
    {
      title: 'Nilai Siswa',
      desc: 'Input dan monitoring nilai rapor serta prestasi siswa sebagai bahan pertimbangan seleksi.',
      icon: '🏆'
    }
  ];

  const faqs = [
    {
      q: 'Bagaimana cara melihat daftar siswa per jurusan?',
      a: 'Klik menu "Siswa Pendaftar" di sidebar, lalu pilih jurusan yang diinginkan (TKJ, Akuntansi, ATP, atau DKV).'
    },
    {
      q: 'Di mana saya bisa melihat grafik tren pendaftaran?',
      a: 'Grafik tren pendaftaran tersedia langsung di halaman utama (Dashboard) pada bagian tengah.'
    },
    {
      q: 'Bagaimana jika ada berkas siswa yang salah?',
      a: 'Gunakan fitur "Verifikasi Berkas", klik siswa tersebut, lalu berikan catatan revisi pada dokumen yang bermasalah.'
    }
  ];

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary to-blue-700 rounded-[40px] p-12 text-white shadow-2xl shadow-primary/20">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <BookOpen size={200} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-black mb-4 tracking-tight">Panduan Dashboard PPDB</h1>
          <p className="text-blue-100 text-lg font-medium leading-relaxed opacity-90">
            Masih bingung dengan fitur-fitur yang ada? Halaman ini akan membantu Anda memahami seluruh alat yang tersedia di dashboard administrasi SMKN 1 Simpang Pematang.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 flex flex-col gap-8">
          {/* Dashboard Tour Section */}
          <div className="bg-bg-card rounded-[32px] p-8 border border-border shadow-sm">
            <h2 className="text-xl font-black text-text-main mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Fitur Utama Dashboard
            </h2>
            <div className="grid grid-cols-2 gap-6">
              {dashboardFeatures.map((feature, idx) => (
                <div key={idx} className="p-6 bg-bg-soft rounded-3xl border border-border hover:border-primary/20 hover:bg-bg-card transition-all group">
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
                    {feature.icon}
                  </div>
                  <h4 className="text-[16px] font-black text-text-main mb-2">{feature.title}</h4>
                  <p className="text-[13px] text-text-muted font-medium leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-bg-card rounded-[32px] p-8 border border-border shadow-sm">
            <h2 className="text-xl font-black text-text-main mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
              Pertanyaan Umum
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="group border border-border rounded-2xl overflow-hidden transition-all hover:border-primary/30">
                  <summary className="flex items-center justify-between p-5 cursor-pointer bg-bg-soft/50 list-none font-bold text-text-main group-open:bg-primary group-open:text-white transition-all">
                    <span>{faq.q}</span>
                    <ChevronRight size={18} className="transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="p-5 text-[14px] text-text-muted font-medium bg-bg-card leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Support Card */}
        <div className="flex flex-col gap-6">
          <div className="bg-bg-card rounded-[32px] p-8 border border-border shadow-sm sticky top-24">
            <h2 className="text-xl font-black text-text-main mb-6">Butuh Bantuan Lebih?</h2>
            <p className="text-[13px] text-text-muted font-medium mb-8 leading-relaxed">
              Jika panduan di atas belum menjawab pertanyaan Anda, silakan hubungi tim dukungan kami.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-bg-soft rounded-2xl">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-[12px] font-black text-text-main">WhatsApp</p>
                  <p className="text-[12px] text-text-muted font-bold">+62 812-3456-7890</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-bg-soft rounded-2xl">
                <div className="w-10 h-10 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[12px] font-black text-text-main">Email Support</p>
                  <p className="text-[12px] text-text-muted font-bold">admin.support@smk.sch.id</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-8 py-4 bg-bg-soft text-text-muted font-bold text-[13px] rounded-2xl hover:bg-primary hover:text-white transition-all border border-border">
              Lihat Tutorial Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
