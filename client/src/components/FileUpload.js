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

      const formData = new FormData();
      formData.append('file', file);
      formData.append('parseType', parseType);
      formData.append('isVerbatim', isVerbatim);
      formData.append('isNews', isNews);
      formData.append('language', language);
      setUploadedFile(file);
      onFileUploaded(file);
      console.log(file.name);
      uploadFileName(file.name);

      fetch('http://localhost:3001/api/parse', {
        method: 'POST',
        body: formData
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to parse file');
          }
          return response.text();
        })
        .then(parsedFileContent => {
          onFileUploaded(parsedFileContent);
        })
        .catch(error => {
          console.error('Error parsing file:', error);
        });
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
