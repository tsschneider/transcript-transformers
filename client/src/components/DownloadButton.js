import React from 'react';
import Button from 'react-bootstrap/Button';

const DownloadButton = ({ uploadedFile }) => {
    const handleDownload = () => {
        if (uploadedFile) {
            const fileUrl = URL.createObjectURL(uploadedFile);

            const downloadLink = document.createElement('a');
            downloadLink.href = fileUrl;
            downloadLink.download = uploadedFile.name; 

            document.body.appendChild(downloadLink);
            downloadLink.click();

            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(fileUrl);
        } else {
            console.log("No file uploaded");
        }
    };

    return (
        <Button variant="success" onClick={handleDownload}>
            Download
        </Button>
    );
};

export default DownloadButton;
