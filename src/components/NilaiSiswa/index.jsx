import React from 'react';
import NilaiRaport from './NilaiRaport';
import NilaiTes from './NilaiTes';

const NilaiSiswa = ({ applicants, setApplicants, activeTab }) => {
  if (activeTab.startsWith('nilai-tes')) {
    return <NilaiTes applicants={applicants} setApplicants={setApplicants} activeTab={activeTab} />;
  }

  return <NilaiRaport applicants={applicants} setApplicants={setApplicants} activeTab={activeTab} />;
};

export default NilaiSiswa;
