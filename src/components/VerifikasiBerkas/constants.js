export const getStatusMap = (t) => ({
  'Verified': t('terverifikasiStatus'),
  'Pending': t('menungguStatus'),
  'Revision': t('revisionStatus'),
  'Rejected': t('ditolakStatus')
});

export const getTrackMap = (t) => ({
  'Zonasi': t('zonasi'),
  'Prestasi': t('prestasi'),
  'Afirmasi': t('afirmasi'),
  'Pindah Tugas': t('pindahTugas'),
  'Semua Jalur': t('semuaJalur')
});

export const getDocLabelMap = (t) => ({
  'Ijazah': t('skl'),
  'KK': t('kk'),
  'Akta Kelahiran': t('akta'),
  'Foto 3x4': 'Foto 3x4',
  'Raport': t('raport'),
  'KTP Ayah': t('ktpAyah'),
  'KTP Ibu': t('ktpIbu'),
  'SPTJM': t('sptjm'),
  'KIP': t('kip'),
  'Piagam': t('piagam'),
  'SK OSIS': t('skOsis'),
  'SK Pramuka': t('skPramuka')
});

export const getInitialDocs = (student) => ({
  'Ijazah': student?.docs?.ijazah || 'Pending',
  'KK': student?.docs?.kk || 'Pending',
  'Akta Kelahiran': student?.docs?.akta || 'Pending',
  'Foto 3x4': student?.docs?.foto || 'Pending',
  'Raport': student?.docs?.raport || 'Pending',
  'KTP Ayah': student?.docs?.ktpAyah || 'Pending',
  'KTP Ibu': student?.docs?.ktpIbu || 'Pending',
  'SPTJM': student?.docs?.sptjm || 'Pending',
  'KIP': student?.docs?.kip || 'Pending',
  'Piagam': student?.docs?.piagam || 'Pending',
  'SK OSIS': student?.docs?.skOsis || 'Pending',
  'SK Pramuka': student?.docs?.skPramuka || 'Pending'
});

export const getInitialRemarks = (student) => student?.docRemarks || {
  'Ijazah': '',
  'KK': '',
  'Akta Kelahiran': '',
  'Foto 3x4': '',
  'Raport': '',
  'KTP Ayah': '',
  'KTP Ibu': '',
  'SPTJM': '',
  'KIP': '',
  'Piagam': '',
  'SK OSIS': '',
  'SK Pramuka': ''
};
