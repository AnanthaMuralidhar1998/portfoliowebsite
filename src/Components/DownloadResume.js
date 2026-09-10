import React from "react";
import resume from '../Components/MainResume.docx';

const DownloadResume = () => {
  return (
    <div className="download"> 
    <a href={resume} download> 
      <button> Download Resume </button> 
    </a> 
    </div>  
  );
};

export default DownloadResume; 