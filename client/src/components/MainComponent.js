import React from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import { useDropzone } from 'react-dropzone';
import { MdFileUpload } from 'react-icons/md';

const MainComponent = () => {
  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News 1', 'Documentary 2', 'Jerry 3'];

  const { getRootProps, getInputProps } = useDropzone({
    accept: '.scc, .srt',
    onDrop: (acceptedFiles) => {
      // Handle file processing here
      console.log(acceptedFiles);
    },
  });

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h4>Options:</h4>
      <OptionButton name="Select Language" options={languageOptions} />
      <OptionButton name="Select Style" options={styleOptions} />
      <div {...getRootProps({ className: 'dropzone' })}>
        <input {...getInputProps()} />
        <MdFileUpload size="24px" />
        <p>Drag and drop or click here to upload your file (max 2MB)</p>
      </div>
    </div>
  );
};

export default MainComponent;