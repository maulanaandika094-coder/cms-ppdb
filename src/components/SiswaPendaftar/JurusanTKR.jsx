import React from 'react';
import SiswaBase from './SiswaBase';

const JurusanTKR = ({ applicants, setApplicants }) => {
  return <SiswaBase derivedTrack="TKR" applicants={applicants} setApplicants={setApplicants} />;
};

export default JurusanTKR;
