import React, { useState } from 'react';
import axios from 'axios';
import Button from 'react-bootstrap/Button';

const ParseButton = ({ fileKey }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleParseClick = () => {
        setLoading(true);
        setError('');

        axios.post('http://localhost:3001//api/parse', {
            fileKey,
            parseType: 'defaultType',
            isVerbatim: false, 
            isNews: false      
        })
        .then(response => {
            // Handle the successful parsing here
            console.log('File parsed successfully', response);
            setLoading(false);
        })
        .catch(err => {
            console.error('Error parsing file:', err);
            setError('Error parsing file');
            setLoading(false);
        });
    };

    return (
        <div>
            <Button onClick={handleParseClick} disabled={loading}>
                {loading ? 'Parsing...' : 'Parse File'}
            </Button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default ParseButton;
