import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { MdFileUpload } from 'react-icons/md';
import '../App.css';

const FileUpload = ({ uploadFileName, onFileUploaded, language, parseType, isVerbatim, isNews }) => {
  const [uploadedFile, setUploadedFile] = useState(null);


  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: '.scc, .srt',
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];

      // Check if the file has the correct extension
      if (!file.name.endsWith('.scc') && !file.name.endsWith('.srt')) {
        alert("Please upload a file with .scc or .srt extension.");
        return;
      }
      setUploadedFile(file);
      onFileUploaded(file);
      uploadFileName(file.name);
    },
  });

  return (
    <div>
      <label htmlFor="file-upload" className={`dropzone${isDragActive ? ' active' : ''}`}>
        <input id="file-upload" {...getInputProps()} />
        <MdFileUpload size="200px" />
        <p>{uploadedFile ? `Uploaded file: 📄${uploadedFile.name}` : "Drag and drop or click here to upload your file (max 2MB)"}</p>
      </label>
    </div>
  );

};

export default FileUpload;
