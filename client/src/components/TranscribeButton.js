import React, { useState } from 'react';
import axios from 'axios';
import Button from 'react-bootstrap/Button';

const TranscribeButton = ({ fileKey }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleTranscribeClick = () => {
        setLoading(true);
        setError('');

        axios.post('/api/transcribe', { 
            fileKey, 
        })
        .then(response => {
            // Handle the successful transcription here
            console.log('File transcribed successfully', response);
            setLoading(false);
        })
        .catch(err => {
            console.error('Error transcribing file:', err);
            setError('Error transcribing file');
            setLoading(false);
        });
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
