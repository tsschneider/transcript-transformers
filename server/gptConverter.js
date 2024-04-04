/* This is an example file that shows how to use the gpt module to convert a SRT file to HTML. 
We will assume we get the SRT file from the client and we will convert it to HTML and send it back to the client.
This attempt is just a to see how it might would it look like moving forward.
*/


const express = require('express');
const multer = require('multer'); // Multer is a middleware for handling multipart/form-data, used for uploading files.
const fs = require('fs'); // The fs module provides an API for interacting with the file system.
const axios = require('axios'); // Axios is a promise-based HTTP Client for node.js and the browser.
const upload = multer({ dest: 'uploads/' }); // Configuring multer to store uploaded files in the 'uploads' directory.
const app = express();
const port = 3001;

// Replace 'your_api_key_here' with your actual OpenAI API key.
const apiKey = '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';

// Place this within your existing server file

async function processContentInSegments(content) {
    const segments = content.split('\n\n'); // Split SRT content into segments.
    let processedSegments = [];

    for (const segment of segments) {
        try {
            // Assuming you have a function to process each segment with the GPT API
            const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                model: "gpt-3.5-turbo",
                messages: [{
                    role: "system",
                    content: "Parse the following SRT and convert it into HTML format . Use HTML styling to format the content as necessary."
                }, {
                    role: "user",
                    content: segment // Send each segment to the GPT API
                }]
            }, {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            const processedContent = response.data.choices[0].message.content;
            processedSegments.push(processedContent);
        } catch (error) {
            console.error('Error processing segment with GPT:', error);
            // Decide how to handle partial failure. One option: add the original segment.
            processedSegments.push(segment);
        }
    }

    return processedSegments.join('\n\n'); // Reassemble the processed segments.
}




// Define an endpoint to handle POST requests to '/convert-srt-to-html'.
// This endpoint expects a file to be uploaded with the request.
app.post('/convert-srt-to-html', upload.single('file'), async (req, res) => {
    const srtFilePath = req.file.path;

    try {
        const srtContent = await fs.readFile(srtFilePath, 'utf-8');
        const processedHtmlContent = await processContentInSegments(srtContent);

        // Send the processed HTML content back to the client
        res.send(processedHtmlContent);
    } catch (error) {
        console.error('An error occurred during file conversion:', error);
        res.status(500).send('Conversion failed');
    } finally {
        // Clean up the uploaded file
        fs.unlink(srtFilePath, err => {
            if (err) console.error('Error deleting the uploaded file:', err);
        });
    }
});

// Start the Express server on the specified port.
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
