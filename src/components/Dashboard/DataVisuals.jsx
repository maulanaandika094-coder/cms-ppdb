import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 flex flex-col gap-1.5">
        <p className="text-[13px] text-slate-700 font-bold">{label}</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#3b4fd4]"></span>
          <p className="text-[13px] text-slate-500 font-medium">
            Pendaftar: <span className="font-bold text-slate-700">{payload[0].value}</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3.5 rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-100/80 flex flex-col gap-1">
        <p className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-sans">{data.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: payload[0].color }}></span>
          <p className="text-xs font-black text-slate-800 font-sans">
            {data.value}% <span className="text-[10px] text-slate-400 font-bold uppercase ml-0.5">({data.count} Siswa)</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

const DataVisuals = ({ applicants = [] }) => {
  const { t } = useLanguage();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalCount = applicants.length;

  // 1. Calculate pieData based on real track counts
  const tkjCount = applicants.filter(a => a.track === 'TKJ').length;
  const akuntansiCount = applicants.filter(a => a.track === 'Akuntansi').length;
  const atpCount = applicants.filter(a => a.track === 'ATP').length;
  const dkvCount = applicants.filter(a => a.track === 'DKV').length;
  const tkrCount = applicants.filter(a => a.track === 'TKR').length;

  const pieData = [
    { name: t('tkj'), value: totalCount ? Math.round((tkjCount / totalCount) * 100) : 0, count: tkjCount },
    { name: t('akuntansi'), value: totalCount ? Math.round((akuntansiCount / totalCount) * 100) : 0, count: akuntansiCount },
    { name: t('atp'), value: totalCount ? Math.round((atpCount / totalCount) * 100) : 0, count: atpCount },
    { name: t('DKV'), value: totalCount ? Math.round((dkvCount / totalCount) * 100) : 0, count: dkvCount },
    { name: t('TKR'), value: totalCount ? Math.round((tkrCount / totalCount) * 100) : 0, count: tkrCount },
  ];

  // 2. Calculate registration trend over dates
  const dateCounts = {};
  applicants.forEach(a => {
    const d = a.date || '16 Mei 2026';
    dateCounts[d] = (dateCounts[d] || 0) + 1;
  });

  const uniqueDates = [...new Set(applicants.map(a => a.date || '16 Mei 2026'))].slice(-7);
  if (uniqueDates.length === 0) {
    uniqueDates.push('16 Mei 2026');
  }

  const lineData = uniqueDates.map(date => ({
    name: date,
    pendaftar: dateCounts[date] || 0
  }));

  // Align donut colors: Blue (TKJ), Green (AKL), Yellow/Orange (BDP), Purple (RPL)
  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="grid grid-cols-[2fr_1fr] gap-8 mb-10">
      {/* Trend Chart Card */}
      <div className="bg-bg-card p-8 rounded-[28px] shadow-sm border border-border/80 hover:border-primary/10 hover:shadow-xl hover:shadow-primary/5 transition-all group">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-[18px] font-extrabold text-text-main tracking-tight">{t('trenPendaftaranTitle')}</h3>
            <p className="text-[13px] text-text-muted font-medium">{t('trenPendaftaranDesc')}</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-[12px] font-bold text-text-muted hover:bg-bg-soft transition-all shadow-sm active:scale-95 cursor-pointer">
            {t('tujuhHariTerakhir') || '7 Hari Terakhir'} <ChevronDown size={14} className="text-text-muted/50" />
          </button>
        </div>
        
        <div className="h-[320px] w-full">
          {isMounted && (
            <ResponsiveContainer width="99%" height={320}>
              <AreaChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPendaftar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b4fd4" stopOpacity={0.08}/>
                    <stop offset="95%" stopColor="#3b4fd4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.6} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-text-muted)', fontSize: 11, fontWeight: 700 }}
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-text-muted)', fontSize: 11, fontWeight: 700 }}
                  dx={-10}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="pendaftar" 
                  stroke="#3b4fd4" 
                  strokeWidth={2.5} 
                  fillOpacity={1}
                  fill="url(#colorPendaftar)"
                  dot={false}
                  activeDot={{ r: 5, strokeWidth: 3, stroke: '#ffffff', fill: '#3b4fd4' }}
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Track Distribution Card */}
      <div className="bg-bg-card p-8 rounded-[28px] shadow-sm border border-border/80 hover:border-primary/10 hover:shadow-xl hover:shadow-primary/5 transition-all flex flex-col">
        <div className="mb-10">
          <h3 className="text-[18px] font-extrabold text-text-main tracking-tight">{t('distribusiJalurTitle')}</h3>
          <p className="text-[13px] text-text-muted font-medium">{t('distribusiJalurDesc')}</p>
        </div>

        <div className="h-[220px] w-full flex items-center justify-center relative flex-1">
          {isMounted && (
            <ResponsiveContainer width="99%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={75}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]} 
                      className="hover:opacity-80 transition-opacity cursor-pointer outline-none" 
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-2">
            <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">{totalCount}</span>
            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest mt-1.5">{t('totalPendaftar') || 'TOTAL PENDAFTAR'}</span>
          </div>
        </div>

        <div className="mt-6 space-y-3.5 flex-1 flex flex-col justify-center">
          {pieData.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between group cursor-pointer py-1 hover:bg-slate-50/50 rounded-xl px-2 -mx-2 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full ring-4 transition-transform group-hover:scale-110" style={{ backgroundColor: COLORS[index % COLORS.length], ringColor: `${COLORS[index % COLORS.length]}15` }}></div>
                <span className="text-[13px] text-slate-500 font-extrabold group-hover:text-slate-800 transition-colors">{item.name}</span>
              </div>
              <span className="text-[13px] font-black text-slate-800">
                {item.value}% <span className="text-slate-400 font-bold text-[11px] ml-1">({item.count})</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataVisuals;
