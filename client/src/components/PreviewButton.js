import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const PreviewButton = ({ parsedFileContent }) => {
    const [showPreview, setShowPreview] = useState(false);
    const [fileContent, setFileContent] = useState('');

    const handlePreview = () => {
        if (parsedFileContent) {
            setShowPreview(true);
            setFileContent(parsedFileContent.trim()); // Trimming white spaces at the start and end
        }
    };

    const handleClose = () => {
        setShowPreview(false);
    };

    return (
        <>
            <Button variant="success" onClick={handlePreview}>
                Preview
            </Button>
            <Modal show={showPreview} onHide={handleClose} size="xl">
                <Modal.Header closeButton>
                    <Modal.Title>Preview</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {fileContent ? (
                        <div className="preview-window">
                            <div 
                                className="content-container" 
                                dangerouslySetInnerHTML={{ __html: fileContent }} 
                            />
                        </div>
                    ) : (
                        <p>No file uploaded</p>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default PreviewButton;
