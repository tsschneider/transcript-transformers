// ClearFileButton.js

import React from 'react';
import Button from 'react-bootstrap/Button';

const ClearFileButton = ({ onClearFile }) => {
    return (
        <Button className="clear-file-button" onClick={onClearFile}>
            Clear File
        </Button>
    );
}

export default ClearFileButton;