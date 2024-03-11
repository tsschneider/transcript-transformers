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

// Define an endpoint to handle POST requests to '/convert-srt-to-html'.
// This endpoint expects a file to be uploaded with the request.
app.post('/convert-srt-to-html', upload.single('file'), async (req, res) => {
    const srtFilePath = req.file.path; // Access the path of the uploaded SRT file stored by multer.

    try {
        // Read the contents of the uploaded SRT file using fs.readFileSync.
        // This method blocks the execution until the file is read.
        const srtContent = fs.readFileSync(srtFilePath, 'utf-8');

        // Prepare and send a POST request to the ChatGPT API to convert the SRT content to HTML.
        // The request body specifies the model and the messages to be sent to the model.
        const response = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: "gpt-3.5-turbo", // Specify the model. Adjust the model as necessary based on your use case.
            messages: [{
                role: "system",
                content: "Parse the following SRT content and convert it into HTML format. Use HTML styling to format the content as necessary."
            }, {
                role: "user",
                content: srtContent // Include the SRT content read from the file.
            }]
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`, // Use your OpenAI API key for authorization.
                'Content-Type': 'application/json'
            }
        });

        // Extract the HTML content from the API response.
        const htmlContent = response.data.choices[0].message.content;

        // Send the HTML content back to the client.
        res.send(htmlContent);
    } catch (error) {
        // Log and return an error message if the conversion fails.
        console.error('An error occurred during file conversion:', error);
        res.status(500).send('Conversion failed');
    } finally {
        // After processing, delete the uploaded SRT file to clean up the server storage.
        // This step is optional but recommended to prevent unnecessary storage usage.
        fs.unlink(srtFilePath, (err) => {
            if (err) console.error('Error deleting the uploaded file:', err);
        });
    }
});

// Start the Express server on the specified port.
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
