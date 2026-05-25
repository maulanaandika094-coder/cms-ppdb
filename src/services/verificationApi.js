export const fetchBerkasAll = async () => {
  try {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
    const token = localStorage.getItem('adminToken');
    console.log('Fetching berkas for verification inside verificationApi...');
    const response = await fetch(`${apiBaseUrl}/berkas/all-berkas`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'ngrok-skip-browser-warning': '69420',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    });
    if (response.status === 401) {
      console.warn('Unauthorized token in fetchBerkasAll. Clearing credentials...');
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      window.location.reload();
      return [];
    }
    if (response.ok) {
      const data = await response.json();
      console.log(data);
      let list = [];
      if (Array.isArray(data)) {
        list = data;
      } else if (data && typeof data === 'object') {
        const foundArray = Object.values(data).find(val => Array.isArray(val));
        if (foundArray) list = foundArray;
      }
      return list;
    }
  } catch (err) {
    console.error('Error fetching berkas list inside verificationApi:', err);
  }
  return [];
};

export const saveVerificationApi = async (studentDbId, tempStatus, remarks, updatedDocs, selectedStudent, finalVerificationStatus) => {
  const actualDbId = selectedStudent?.berkasId || studentDbId;
  const hasDocIds = Object.values(selectedStudent.docDetails || {}).some(d => d && (d.id || d._id));
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
  const token = localStorage.getItem('adminToken');
  const cleanBaseUrl = apiBaseUrl.endsWith('/') ? apiBaseUrl.slice(0, -1) : apiBaseUrl;

  let bodyData = {};
  if (hasDocIds) {
    const documentsToPatch = [];
    Object.entries(tempStatus).forEach(([uiLabel, status]) => {
      const detail = selectedStudent.docDetails?.[uiLabel];
      const docId = detail?.id || detail?._id;
      if (detail && docId) {
        let backendStatus = 'PENDING';
        const s = (status || '').toLowerCase();
        if (s === 'verified' || s === 'approve' || s === 'approved') backendStatus = 'APPROVED';
        else if (s === 'revision' || s === 'revisi' || s === 'perlu revisi') backendStatus = 'REVISI';
        else if (s === 'rejected' || s === 'salah' || s === 'ditolak') backendStatus = 'REJECTED';

        documentsToPatch.push({
          document_id: docId,
          status: backendStatus,
          keterangan: remarks[uiLabel] || ''
        });
      }
    });
    bodyData = {
      documents: documentsToPatch
    };
  } else {
    const mapStatus = (s) => {
      const st = (s || '').toLowerCase();
      if (st === 'verified' || st === 'approve' || st === 'approved') return 'APPROVED';
      if (st === 'revision' || st === 'revisi' || st === 'perlu revisi') return 'REVISI';
      if (st === 'rejected' || st === 'salah' || st === 'ditolak') return 'REJECTED';
      return 'PENDING';
    };

    bodyData = {
      ijazah: mapStatus(updatedDocs.ijazah),
      kk: mapStatus(updatedDocs.kk),
      akta: mapStatus(updatedDocs.akta),
      foto: mapStatus(updatedDocs.foto),
      raport: mapStatus(updatedDocs.raport),
      ktpAyah: mapStatus(updatedDocs.ktpAyah),
      ktpIbu: mapStatus(updatedDocs.ktpIbu),
      sptjm: mapStatus(updatedDocs.sptjm),
      kip: mapStatus(updatedDocs.kip),
      piagam: mapStatus(updatedDocs.piagam),
      skOsis: mapStatus(updatedDocs.skOsis),
      skPramuka: mapStatus(updatedDocs.skPramuka),
      docRemarks: remarks,
      remarks: remarks,
      // Flat fields for backward compatibility with older database schemas
      ijazahRemarks: remarks['Ijazah'] || remarks['ijazah'] || '',
      kkRemarks: remarks['KK'] || remarks['kk'] || '',
      aktaRemarks: remarks['Akta Kelahiran'] || remarks['akta'] || '',
      fotoRemarks: remarks['Foto 3x4'] || remarks['foto'] || '',
      raportRemarks: remarks['Raport'] || remarks['raport'] || '',
      ktpAyahRemarks: remarks['KTP Ayah'] || remarks['ktpAyah'] || '',
      ktpIbuRemarks: remarks['KTP Ibu'] || remarks['ktpIbu'] || '',
      sptjmRemarks: remarks['SPTJM'] || remarks['sptjm'] || '',
      kipRemarks: remarks['KIP'] || remarks['kip'] || '',
      piagamRemarks: remarks['Piagam'] || remarks['piagam'] || '',
      skOsisRemarks: remarks['SK OSIS'] || remarks['skOsis'] || '',
      skPramukaRemarks: remarks['SK Pramuka'] || remarks['skPramuka'] || ''
    };
  }

  console.log('Sending validation update via API to:', `${cleanBaseUrl}/validations/students/${actualDbId}/documents`);
  const response = await fetch(`${cleanBaseUrl}/validations/students/${actualDbId}/documents`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'ngrok-skip-browser-warning': '69420',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    },
    body: JSON.stringify(bodyData)
  });

  if (response.status === 401) {
    console.warn('Unauthorized token in saveVerificationApi. Clearing credentials...');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.reload();
    throw new Error('Unauthorized');
  }

  console.log(actualDbId);
  if (!response.ok) {
    let errorText = '';
    try {
      const errorData = await response.json();
      errorText = JSON.stringify(errorData);
    } catch (e) {
      try {
        errorText = await response.text();
      } catch (e2) {
        errorText = 'No error body';
      }
    }
    throw new Error(`HTTP error! Status: ${response.status}. Details: ${errorText}`);
  }

  return await response.json();
};
