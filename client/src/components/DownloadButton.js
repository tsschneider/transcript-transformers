import React from 'react';
import Button from 'react-bootstrap/Button';

const DownloadButton = ({ fileName, parseType }) => {
    const handleDownload = () => {
        const outputFile = fileName.replace(/\.[^/.]+$/, '') + '.' + (parseType.toLowerCase());
        fetch(`http://localhost:3001/api/download/${outputFile}`)
            .then(response => {
                // Check if the response is successful
                if (!response.ok) {
                    throw new Error('Failed to download file');
                }
                // Return the response to the next `then` block
                return response.blob();
  })
            .then(blob => {
                // Create a URL for the blob
                const url = window.URL.createObjectURL(blob);
                // Create an anchor element to trigger the download
                const a = document.createElement('a');
                a.href = url;
                a.download = outputFile; // Specify the file name for download
                // Append the anchor to the body and trigger the download
                document.body.appendChild(a);
                a.click();
                // Remove the anchor from the body
                document.body.removeChild(a);
            })
            .catch(error => {
                console.error('Error downloading file:', error);
            });
        
    };

    return (
        <Button variant="success" onClick={handleDownload}>
            Download
        </Button>
    );
};

export default DownloadButton;
