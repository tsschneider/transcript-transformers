import React, { useState } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import { useDropzone } from 'react-dropzone';
import { MdFileUpload } from 'react-icons/md';
import DownloadButton from './DownloadButton';
import PreviewButton from './PreviewButton';

const MainComponent = () => {
  const [uploadedFile, setUploadedFile] = useState(null); 

  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News', 'Video'];
  const fileTypeOptions = ['HTML', 'txt'];
  const verbatimOptions = ['Yes', 'No'];

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: '.scc, .srt',
    onDrop: (acceptedFiles) => {
      setUploadedFile(acceptedFiles[0]); 
    },
  });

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
      <div {...getRootProps({ className: `dropzone${isDragActive ? ' active' : ''}` })}>
        <input {...getInputProps()} />
        <MdFileUpload size="100px" />
        <p>Drag and drop or click here to upload your file (max 2MB)</p>
      </div>
      {uploadedFile && (
        <>
          <p>Uploaded File: {uploadedFile.name}</p>
          <div className="buttons-container">
            <PreviewButton uploadedFile={uploadedFile} />
            <DownloadButton uploadedFile={uploadedFile} />
          </div>
        </>
      )}
    </div>
  );
};

export default MainComponent;
