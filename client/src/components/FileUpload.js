import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { MdFileUpload } from 'react-icons/md';
import '../App.css';

const FileUpload = ({ onFileUploaded }) => {
  const [uploadedFile, setUploadedFile] = useState(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: '.scc, .srt',
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      setUploadedFile(file);
      onFileUploaded(file);
    },
  });

  return (
    <div {...getRootProps({ className: `dropzone${isDragActive ? ' active' : ''}` })}>
      <input {...getInputProps()} />
      <MdFileUpload size="200px" />
      <p>{uploadedFile ? `Uploaded file: 📄${uploadedFile.name}` : "⬆️ Drag and drop or click here to upload your file (max 2MB)"}</p>
    </div>
  );
};

export default FileUpload;
