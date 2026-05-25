import React from 'react';
import SiswaBase from './SiswaBase';

const JurusanTKJ = ({ applicants, setApplicants }) => {
  return <SiswaBase derivedTrack="TKJ" applicants={applicants} setApplicants={setApplicants} />;
};

export default JurusanTKJ;
