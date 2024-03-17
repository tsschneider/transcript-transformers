import React, { useState } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import FileUpload from './FileUpload';
import DownloadButton from './DownloadButton';
import PreviewButton from './PreviewButton';

const MainComponent = () => {
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUpload = (file) => {
    setUploadedFile(file);
  };

  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News', 'Video'];
  const fileTypeOptions = ['HTML', 'txt'];
  const verbatimOptions = ['Yes', 'No'];

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h4>Options:</h4>
      <div className="options-container">
        <OptionButton name="Select Language" options={languageOptions} />
        <OptionButton name="Select Style" options={styleOptions} />
        <OptionButton name="Select Output File Type" options={fileTypeOptions} />
        <OptionButton name="Verbatim" options={verbatimOptions} />
      </div>
      <div>
        <FileUpload onFileUploaded={handleFileUpload} />
        {uploadedFile && (
          <>
            <div className="buttons-container">
              <PreviewButton uploadedFile={uploadedFile} />
              <DownloadButton uploadedFile={uploadedFile} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MainComponent;
