import React from 'react';
import { CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

export const getDocIcon = (status, docNote = null) => {
  const s = (status || '').toLowerCase();
  let IconComponent = Clock;
  let iconClass = "text-slate-300";

  if (s === 'verified' || s === 'approve' || s === 'approved' || s === 'valid') {
    IconComponent = CheckCircle2;
    iconClass = "text-emerald-500";
  } else if (s === 'pending' || s === 'proses' || s === 'waiting') {
    IconComponent = Clock;
    iconClass = "text-orange-500";
  } else if (s === 'revision' || s === 'revisi' || s === 'perlu revisi') {
    IconComponent = AlertCircle;
    iconClass = "text-orange-500";
  } else if (s === 'rejected' || s === 'salah' || s === 'ditolak' || s === 'tolak') {
    IconComponent = XCircle;
    iconClass = "text-rose-500";
  }

  return (
    <div className="relative group/tooltip flex items-center justify-center">
      <IconComponent size={18} className={`${iconClass} cursor-help hover:scale-110 transition-transform`} />
      
      {docNote && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl opacity-0 group-hover/tooltip:opacity-100 translate-y-2 group-hover/tooltip:translate-y-0 transition-all pointer-events-none z-[60]">
          <div className="text-[11px] font-bold text-blue-400 uppercase tracking-widest mb-1">Catatan Admin</div>
          <p className="text-[12px] text-white/90 font-medium leading-relaxed italic line-clamp-4">"{docNote}"</p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-[6px] border-transparent border-t-slate-900/90"></div>
        </div>
      )}
    </div>
  );
};

export const getStatusBadge = (status, statusMap = {}) => {
  const styles = {
    Verified: 'bg-emerald-500/10 text-emerald-500',
    Pending: 'bg-blue-500/10 text-blue-500',
    Revision: 'bg-orange-500/10 text-orange-500',
    Rejected: 'bg-rose-500/10 text-rose-500'
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-[12px] font-bold ${styles[status] || styles.Pending}`}>
      {statusMap[status] || status}
    </span>
  );
};

export const calculateVerificationStatuses = (updatedDocs) => {
  const statusValues = Object.values(updatedDocs).map(v => v?.toLowerCase() || 'pending');
  
  let finalVerificationStatus = 'Pending';
  if (statusValues.some(v => v === 'rejected' || v === 'salah')) {
    finalVerificationStatus = 'Rejected';
  } else if (statusValues.some(v => v === 'revision' || v === 'perlu revisi')) {
    finalVerificationStatus = 'Revision';
  } else if (statusValues.every(v => v === 'verified' || v === 'approve' || v === 'approved' || v === 'valid')) {
    finalVerificationStatus = 'Verified';
  }

  let globalDocStatus = 'Proses';
  if (finalVerificationStatus === 'Verified') globalDocStatus = 'Approve';
  if (finalVerificationStatus === 'Revision') globalDocStatus = 'Perlu Revisi';
  if (finalVerificationStatus === 'Rejected') globalDocStatus = 'Reject / Tolak';

  return {
    finalVerificationStatus,
    globalDocStatus
  };
};
