import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';

const TranscribeButton = ({ uploadedFile, onTranscribe, language, isNews, isHTML, isVerbatim }) => {
    const [loading, setLoading] = useState(false);

    const handleTranscribeClick = () => {
        if(uploadedFile) {
            setLoading(true);

            const formData = new FormData();
            formData.append('file', uploadedFile);
            formData.append('language', language);
            formData.append('isNews', isNews);
            formData.append('parseType', isHTML);
            formData.append('isVerbatim', isVerbatim);

            fetch('http://localhost::3001/api/parse', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if(!response.ok) {
                    throw new Error('Failed to transcribe');
                }
                return response.text();
            })
            .then(parsedFileContent => {
                onTranscribe(parsedFileContent);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error transcribing file:', err);
                setLoading(false);
            });
        }
        else {
            alert("Please upload a file with .scc or .srt extension.");
        }
        
    };

    return (
        <div>
            <Button onClick={handleTranscribeClick} disabled={loading}>
                {loading ? 'Transcribing...' : 'Transcribe File'}
            </Button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default TranscribeButton;
