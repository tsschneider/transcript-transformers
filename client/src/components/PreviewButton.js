import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const PreviewButton = ({ uploadedFile }) => {
    const [showPreview, setShowPreview] = useState(false);
    const [fileContent, setFileContent] = useState('');

    const handlePreview = () => {
        setShowPreview(true);
        if (uploadedFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                setFileContent(event.target.result);
            };
            reader.readAsText(uploadedFile);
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
                        <div class="preview-window">
                        <pre class='content-container'>{fileContent}</pre>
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
