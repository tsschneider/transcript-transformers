import React, { useEffect } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import { useDropzone } from 'react-dropzone';
import { MdFileUpload } from 'react-icons/md';


const MainComponent = () => {
  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News', 'Video'];
  const fileTypeOptions = ['HTML', 'txt'];
  const verbatimOptions = ['Yes', 'No'];

  const { getRootProps, getInputProps } = useDropzone({
    accept: '.scc, .srt',
    onDrop: (acceptedFiles) => {
      // Handle file processing here
      const fileExtension = acceptedFiles[0].name.split('.').pop();
      if(fileExtension === 'srt') {
        fetch('/api/upload', {
          method: "POST",
          body: acceptedFiles[0],
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
        })
      }
      console.log(acceptedFiles);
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
      <div {...getRootProps({ className: 'dropzone' })}>
        <input {...getInputProps()} />
        <MdFileUpload size="24px" />
        <p>Drag and drop or click here to upload your file (max 2MB)</p>
      </div>
    </div>
  );
};

export default MainComponent;