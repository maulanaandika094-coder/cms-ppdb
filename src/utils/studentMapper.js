export const mapStudentList = (studentList, berkasList, t = (key) => key) => {
  const trackMap = {
    'Zonasi': t('zonasi') || 'Zonasi',
    'Prestasi': t('prestasi') || 'Prestasi',
    'Afirmasi': t('afirmasi') || 'Afirmasi',
    'Pindah Tugas': t('pindahTugas') || 'Pindah Tugas',
    'Semua Jalur': t('semuaJalur') || 'Semua Jalur'
  };

  return (studentList || []).map(u => {
    const studentIdStr = (u.idUser || u._id || u.userId || u.id)?.toString().toLowerCase();
    const matchedBerkas = (berkasList || []).find(b => {
      const bKey = (b.userId || b.user_id || b.studentId || b.student_id || b.id || b._id)?.toString().toLowerCase();
      const bEmail = b.email?.toLowerCase();
      const bNisn = b.nisn?.toString();
      
      const studentEmail = u.email?.toLowerCase();
      const studentNisn = u.nisn?.toString();
      
      if (bKey && bKey === studentIdStr) return true;
      if (bEmail && studentEmail && bEmail === studentEmail) return true;
      if (bNisn && studentNisn && bNisn === studentNisn) return true;
      return false;
    }) || {};

    // 1. Extract dynamic track/jurusan name and map it to standard UI major names
    let rawTrack = (u.track || u.jurusan || u.trackName || u.prodi || u.programStudi || u.program_studi || matchedBerkas.track || '').toString().toUpperCase();
    let track = '-';
    if (rawTrack.includes('TKJ') || rawTrack.includes('KOMPUTER') || rawTrack.includes('JARINGAN')) {
      track = 'TKJ';
    } else if (rawTrack.includes('AKUNTANSI') || rawTrack.includes('AK') || rawTrack.includes('KEUANGAN')) {
      track = 'Akuntansi';
    } else if (rawTrack.includes('ATP') || rawTrack.includes('PERKEBUNAN') || rawTrack.includes('TANAMAN') || rawTrack.includes('AGRIBISNIS')) {
      track = 'ATP';
    } else if (rawTrack.includes('DKV') || rawTrack.includes('VISUAL') || rawTrack.includes('DESAIN') || rawTrack.includes('MULTIMEDIA')) {
      track = 'DKV';
    } else if (rawTrack.includes('TKR') || rawTrack.includes('OTOMOTIF') || rawTrack.includes('KENDARAAN')) {
      track = 'TKR';
    }

    // 2. Extract and map docStatus (status berkas) dynamically
    const uDocs = u.docs || u.dokumen || u.documents || u.validations || {};
    const bDocs = matchedBerkas.berkas || {};
    const docStatuses = [
      bDocs.surat_keterangan_lulus?.status || matchedBerkas.ijazah || uDocs.ijazah,
      bDocs.kartu_keluarga?.status || matchedBerkas.kk || uDocs.kk,
      bDocs.akta_kelahiran?.status || matchedBerkas.akta || uDocs.akta || uDocs.aktaLahiran || uDocs.akta_kelahiran,
      bDocs.pas_foto?.status || matchedBerkas.foto || uDocs.foto,
      bDocs.raport?.status || matchedBerkas.raport || uDocs.raport,
      bDocs.ktp_ayah?.status || matchedBerkas.ktpAyah || uDocs.ktpAyah,
      bDocs.ktp_ibu?.status || matchedBerkas.ktpIbu || uDocs.ktpIbu,
      bDocs.sptjm?.status || matchedBerkas.sptjm || uDocs.sptjm,
      bDocs.kartu_indonesia_pintar?.status || matchedBerkas.kip || uDocs.kip,
      bDocs.piagam?.status || matchedBerkas.piagam || uDocs.piagam,
      bDocs.sk_osis?.status || matchedBerkas.skOsis || uDocs.skOsis,
      bDocs.sk_pramuka?.status || matchedBerkas.skPramuka || uDocs.skPramuka
    ].map(v => v?.toString().toLowerCase()).filter(v => v !== undefined && v !== 'undefined' && v !== '');

    let docStatus = 'Proses';
    if (docStatuses.length > 0) {
      if (docStatuses.some(v => v === 'rejected' || v === 'salah' || v === 'ditolak')) {
        docStatus = 'Reject / Tolak';
      } else if (docStatuses.some(v => v === 'revision' || v === 'perlu revisi' || v === 'revisi')) {
        docStatus = 'Perlu Revisi';
      } else if (docStatuses.some(v => v === 'pending' || v === 'waiting' || v === 'proses')) {
        docStatus = 'Proses';
      } else if (docStatuses.every(v => v === 'verified' || v === 'approve' || v === 'approved' || v === 'valid' || v === 'terverifikasi')) {
        docStatus = 'Approve';
      } else {
        // Fallback to legacy string check
        let rawDoc = (
          matchedBerkas.docStatus || matchedBerkas.doc_status || 
          matchedBerkas.statusVerifikasi || matchedBerkas.status_verifikasi || 
          matchedBerkas.statusBerkas || matchedBerkas.status_berkas || 
          matchedBerkas.verificationStatus || matchedBerkas.verification_status || 
          u.docStatus || u.doc_status || u.statusVerifikasi || u.status_verifikasi ||
          u.statusBerkas || u.status_berkas || u.verificationStatus || u.verification_status ||
          'Proses'
        ).toString().toLowerCase();
        if (rawDoc.includes('belum') || rawDoc.includes('proses') || rawDoc.includes('pending')) {
          docStatus = 'Proses';
        } else if (rawDoc.includes('lengkap') || rawDoc.includes('approve') || rawDoc.includes('verified') || rawDoc.includes('verifikasi')) {
          docStatus = 'Approve';
        } else if (rawDoc.includes('revisi') || rawDoc.includes('revision') || rawDoc.includes('salah')) {
          docStatus = 'Perlu Revisi';
        } else if (rawDoc.includes('tolak') || rawDoc.includes('reject')) {
          docStatus = 'Reject / Tolak';
        }
      }
    } else {
      // Fallback legacy string check if no individual documents are found
      let rawDoc = (
        matchedBerkas.docStatus || matchedBerkas.doc_status || 
        matchedBerkas.statusVerifikasi || matchedBerkas.status_verifikasi || 
        matchedBerkas.statusBerkas || matchedBerkas.status_berkas || 
        matchedBerkas.verificationStatus || matchedBerkas.verification_status || 
        u.docStatus || u.doc_status || u.statusVerifikasi || u.status_verifikasi ||
        u.statusBerkas || u.status_berkas || u.verificationStatus || u.verification_status ||
        'Proses'
      ).toString().toLowerCase();
      if (rawDoc.includes('belum') || rawDoc.includes('proses') || rawDoc.includes('pending')) {
        docStatus = 'Proses';
      } else if (rawDoc.includes('lengkap') || rawDoc.includes('approve') || rawDoc.includes('verified') || rawDoc.includes('verifikasi')) {
        docStatus = 'Approve';
      } else if (rawDoc.includes('revisi') || rawDoc.includes('revision') || rawDoc.includes('salah')) {
        docStatus = 'Perlu Revisi';
      } else if (rawDoc.includes('tolak') || rawDoc.includes('reject')) {
        docStatus = 'Reject / Tolak';
      }
    }

    // 3. Extract and map admissionStatus (status seleksi/kelulusan) dynamically
    let rawAdm = (u.status_siswa || u.statusSiswa || u.admissionStatus || u.admission_status || u.statusKelulusan || u.status_kelulusan || u.statusSeleksi || u.status_seleksi || u.status || 'Proses').toString().toLowerCase();
    let admissionStatus = 'Proses';
    if (rawAdm.includes('lolos') || rawAdm.includes('lulus') || rawAdm.includes('diterima') || rawAdm.includes('accepted') || rawAdm.includes('pass')) {
      admissionStatus = 'Lolos';
    } else if (rawAdm.includes('tidak') || rawAdm.includes('gagal') || rawAdm.includes('rejected') || rawAdm.includes('fail') || rawAdm.includes('tidak lolos') || rawAdm.includes('ditolak')) {
      admissionStatus = 'Tidak Lolos';
    } else if (rawAdm.includes('cadangan') || rawAdm.includes('waitlist')) {
      admissionStatus = 'Cadangan';
    }

    return {
      id: u.idUser || u.id || u.studentId || u.student_id || u._id || `PPDB${Math.floor(100 + Math.random() * 900)}`,
      berkasId: matchedBerkas.id || matchedBerkas._id || matchedBerkas.userId || matchedBerkas.user_id,
      no_daftar: u.no_daftar || (u.idUser ? `SPMB-${u.idUser}` : null) || u.noDaftar || u.registrationId || '-',
      _id: u.idUser || u._id || u.userId || u.id,
      userId: u.idUser || u.userId || u._id || u.id,
      email: u.email || '-',
      name: u.name || u.nama || u.fullName || u.fullname || u.nama_lengkap || u.namaLengkap || u.username || u.email || 'Siswa Pendaftar',
      nisn: u.nisn || u.nis || '0000000000',
      nik: u.nik || '-',
      jenis_kelamin: u.jenis_kelamin || u.jenisKelamin || u.gender || '-',
      tempat_lahir: u.tempat_lahir || u.tempatLahir || '-',
      tanggal_lahir: u.tanggal_lahir || u.tanggalLahir || '-',
      agama: u.agama || '-',
      no_hp: u.no_hp || u.phone || u.noHp || u.noHP || u.telepon || u.no_telepon || u.noTelepon || '-',
      alamat: u.alamat || u.address || u.alamat_lengkap || u.alamatLengkap || '-',
      school: u.school || u.asal_sekolah || u.asalSekolah || u.sekolah || u.sekolah_asal || u.sekolahAsal || 'SMP Negeri',
      akreditasi_sekolah: u.akreditasi_sekolah || u.akreditasiSekolah || u.akreditasi || '-',
      tahun_lulus: u.tahun_lulus || u.tahunLulus || '-',
      nama_ayah: u.nama_ayah || u.namaAyah || '-',
      pekerjaan_ayah: u.pekerjaan_ayah || u.pekerjaanAyah || '-',
      no_hp_ayah: u.no_hp_ayah || u.noHpAyah || '-',
      nama_ibu: u.nama_ibu || u.namaIbu || '-',
      pekerjaan_ibu: u.pekerjaan_ibu || u.pekerjaanIbu || '-',
      no_hp_ibu: u.no_hp_ibu || u.noHpIbu || '-',
      nama_wali: u.nama_wali || u.namaWali || '-',
      pekerjaan_wali: u.pekerjaan_wali || u.pekerjaanWali || '-',
      no_hp_wali: u.no_hp_wali || u.noHpWali || '-',
      track: track,
      date: u.date || u.tanggal || (u.createdAt ? new Date(u.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '16 Mei 2026'),
      docStatus: docStatus,
      admissionStatus: admissionStatus,
      verificationStatus: matchedBerkas.verificationStatus || matchedBerkas.verification_status || (docStatus === 'Approve' ? 'Verified' : (docStatus === 'Perlu Revisi' ? 'Revision' : (docStatus === 'Reject / Tolak' ? 'Rejected' : 'Pending'))),
      grades: {
        sem1: u.grades?.sem1 || u.nilai?.sem1 || u.sem1 || 0,
        sem2: u.grades?.sem2 || u.nilai?.sem2 || u.sem2 || 0,
        sem3: u.grades?.sem3 || u.nilai?.sem3 || u.sem3 || 0,
        sem4: u.grades?.sem4 || u.nilai?.sem4 || u.sem4 || 0,
        sem5: u.grades?.sem5 || u.nilai?.sem5 || u.sem5 || 0,
        tes_matematika: u.grades?.tes_matematika || u.nilai?.tes_matematika || 0,
        tes_bindonesia: u.grades?.tes_bindonesia || u.nilai?.tes_bindonesia || 0,
        tes_agama: u.grades?.tes_agama || u.nilai?.tes_agama || 0,
        tes_binggris: u.grades?.tes_binggris || u.nilai?.tes_binggris || 0,
        piagam: u.grades?.piagam || u.nilai?.piagam || u.piagam || 0
      },
      docRemarks: {
        'Ijazah': bDocs.surat_keterangan_lulus?.keterangan || matchedBerkas.ijazahRemarks || matchedBerkas.docRemarks?.['Ijazah'] || u.docRemarks?.['Ijazah'] || '',
        'KK': bDocs.kartu_keluarga?.keterangan || matchedBerkas.kkRemarks || matchedBerkas.docRemarks?.['KK'] || u.docRemarks?.['KK'] || '',
        'Akta Kelahiran': bDocs.akta_kelahiran?.keterangan || matchedBerkas.aktaRemarks || matchedBerkas.docRemarks?.['Akta Kelahiran'] || u.docRemarks?.['Akta Kelahiran'] || '',
        'Foto 3x4': bDocs.pas_foto?.keterangan || matchedBerkas.fotoRemarks || matchedBerkas.docRemarks?.['Foto 3x4'] || u.docRemarks?.['Foto 3x4'] || '',
        'Raport': bDocs.raport?.keterangan || matchedBerkas.raportRemarks || matchedBerkas.docRemarks?.['Raport'] || u.docRemarks?.['Raport'] || '',
        'KTP Ayah': bDocs.ktp_ayah?.keterangan || matchedBerkas.ktpAyahRemarks || matchedBerkas.docRemarks?.['KTP Ayah'] || u.docRemarks?.['KTP Ayah'] || '',
        'KTP Ibu': bDocs.ktp_ibu?.keterangan || matchedBerkas.ktpIbuRemarks || matchedBerkas.docRemarks?.['KTP Ibu'] || u.docRemarks?.['KTP Ibu'] || '',
        'SPTJM': bDocs.sptjm?.keterangan || matchedBerkas.sptjmRemarks || matchedBerkas.docRemarks?.['SPTJM'] || u.docRemarks?.['SPTJM'] || '',
        'KIP': bDocs.kartu_indonesia_pintar?.keterangan || matchedBerkas.kipRemarks || matchedBerkas.docRemarks?.['KIP'] || u.docRemarks?.['KIP'] || '',
        'Piagam': bDocs.piagam?.keterangan || matchedBerkas.piagamRemarks || matchedBerkas.docRemarks?.['Piagam'] || u.docRemarks?.['Piagam'] || '',
        'SK OSIS': bDocs.sk_osis?.keterangan || matchedBerkas.skOsisRemarks || matchedBerkas.docRemarks?.['SK OSIS'] || u.docRemarks?.['SK OSIS'] || '',
        'SK Pramuka': bDocs.sk_pramuka?.keterangan || matchedBerkas.skPramukaRemarks || matchedBerkas.docRemarks?.['SK Pramuka'] || u.docRemarks?.['SK Pramuka'] || ''
      },
      docDetails: {
        'Ijazah': bDocs.surat_keterangan_lulus || {},
        'KK': bDocs.kartu_keluarga || {},
        'Akta Kelahiran': bDocs.akta_kelahiran || {},
        'Foto 3x4': bDocs.pas_foto || {},
        'Raport': bDocs.raport || {},
        'KTP Ayah': bDocs.ktp_ayah || {},
        'KTP Ibu': bDocs.ktp_ibu || {},
        'SPTJM': bDocs.sptjm || {},
        'KIP': bDocs.kartu_indonesia_pintar || {},
        'Piagam': bDocs.piagam || {},
        'SK OSIS': bDocs.sk_osis || {},
        'SK Pramuka': bDocs.sk_pramuka || {}
      },
      docs: {
        ijazah: uDocs.ijazah || bDocs.surat_keterangan_lulus?.status || matchedBerkas.ijazah || (docStatus === 'Approve' ? 'verified' : 'pending'),
        kk: uDocs.kk || bDocs.kartu_keluarga?.status || matchedBerkas.kk || (docStatus === 'Approve' ? 'verified' : 'pending'),
        akta: uDocs.akta || bDocs.akta_kelahiran?.status || matchedBerkas.akta || (docStatus === 'Approve' ? 'verified' : 'pending'),
        foto: uDocs.foto || bDocs.pas_foto?.status || matchedBerkas.foto || (docStatus === 'Approve' ? 'verified' : 'pending'),
        raport: uDocs.raport || bDocs.raport?.status || matchedBerkas.raport || (docStatus === 'Approve' ? 'verified' : 'pending'),
        ktpAyah: uDocs.ktpAyah || bDocs.ktp_ayah?.status || matchedBerkas.ktpAyah || (docStatus === 'Approve' ? 'verified' : 'pending'),
        ktpIbu: uDocs.ktpIbu || bDocs.ktp_ibu?.status || matchedBerkas.ktpIbu || (docStatus === 'Approve' ? 'verified' : 'pending'),
        sptjm: uDocs.sptjm || bDocs.sptjm?.status || matchedBerkas.sptjm || (docStatus === 'Approve' ? 'verified' : 'pending'),
        kip: uDocs.kip || bDocs.kartu_indonesia_pintar?.status || matchedBerkas.kip || (docStatus === 'Approve' ? 'verified' : 'pending'),
        piagam: uDocs.piagam || bDocs.piagam?.status || matchedBerkas.piagam || (docStatus === 'Approve' ? 'verified' : 'pending'),
        skOsis: uDocs.skOsis || bDocs.sk_osis?.status || matchedBerkas.skOsis || (docStatus === 'Approve' ? 'verified' : 'pending'),
        skPramuka: uDocs.skPramuka || bDocs.sk_pramuka?.status || matchedBerkas.skPramuka || (docStatus === 'Approve' ? 'verified' : 'pending')
      }
    };
  });
};
