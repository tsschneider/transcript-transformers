import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { MdFileUpload } from 'react-icons/md';
import '../App.css';

const FileUpload = ({ onFileUploaded, isHTML, isVerbatim }) => {
  const [uploadedFile, setUploadedFile] = useState(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: '.scc, .srt',
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];

      const formData = new FormData();
      formData.append('file', file);
      formData.append('isHTML', true);
      formData.append('isVerbatim', true);

      setUploadedFile(file);
      onFileUploaded(file);

      fetch('http://localhost:3001/api/parse', {
        method: 'POST',
        body: formData
      })
      .then(response => {
        if (!response.ok) {
            throw new Error('Failed to parse file');
        }
        return response.blob();
    })
    .then(parsedFileBlob => {
        // Create a URL for the blob object
        const parsedFileURL = URL.createObjectURL(parsedFileBlob);
        
        // Open the URL in a new tab or window for the user to download
        window.open(parsedFileURL);
    })
    .catch(error => {
        console.error('Error parsing file:', error);
    });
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
