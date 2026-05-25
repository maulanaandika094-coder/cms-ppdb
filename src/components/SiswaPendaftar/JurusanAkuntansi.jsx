import React from 'react';
import SiswaBase from './SiswaBase';

const JurusanAkuntansi = ({ applicants, setApplicants }) => {
  return <SiswaBase derivedTrack="Akuntansi" applicants={applicants} setApplicants={setApplicants} />;
};

export default JurusanAkuntansi;
