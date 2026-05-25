import React from 'react';
import SiswaBase from './SiswaBase';

const JurusanDKV = ({ applicants, setApplicants }) => {
  return <SiswaBase derivedTrack="DKV" applicants={applicants} setApplicants={setApplicants} />;
};

export default JurusanDKV;
