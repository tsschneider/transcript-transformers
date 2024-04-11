import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';

const TranscribeButton = ({ uploadedFile, onTranscribe, onStartLoading, language, parseStyle, parseType, isVerbatim, disabled }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleTranscribeClick = () => {
        if (disabled) {
            return;
        }

        if (uploadedFile) {
            setLoading(true);
            onStartLoading(true);

            const formData = new FormData();
            formData.append('file', uploadedFile);
            formData.append('language', language);
            formData.append('parseStyle', parseStyle);
            formData.append('parseType', parseType);
            formData.append('isVerbatim', isVerbatim);

            fetch('http://localhost:3001/api/parse', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to transcribe');
                }
                return response.text();
            })
            .then(parsedFileContent => {
                onTranscribe(parsedFileContent);
                setLoading(false);
                onStartLoading(false);
            })
            .catch(err => {
                console.error('Error transcribing file:', err);
                setError(err.message);
                setLoading(false);
                onStartLoading(false);
            });
        } else {
            alert("Please upload a file with .scc or .srt extension.");
        }
    };

    return (
        <div>
            <Button onClick={handleTranscribeClick} disabled={disabled || loading}>
                {loading ? 'Transcribing...' : 'Transcribe File'}
            </Button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default TranscribeButton;
