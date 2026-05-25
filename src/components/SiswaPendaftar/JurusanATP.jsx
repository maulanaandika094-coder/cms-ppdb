import React from 'react';
import SiswaBase from './SiswaBase';

const JurusanATP = ({ applicants, setApplicants }) => {
  return <SiswaBase derivedTrack="ATP" applicants={applicants} setApplicants={setApplicants} />;
};

export default JurusanATP;
