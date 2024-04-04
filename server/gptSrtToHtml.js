/* This is an example file that shows how to use the gpt module to convert a SRT file to HTML. 
We will assume we get the SRT file from the client and we will convert it to HTML and send it back to the client.
This attempt is just a to see how it might would it look like moving forward.
*/


const express = require('express');
const multer = require('multer'); // Multer is a middleware for handling multipart/form-data, used for uploading files.
const fs = require('fs').promises; // Import the promises-based version of the fs module
const axios = require('axios'); // Axios is a promise-based HTTP Client for node.js and the browser.
const upload = multer({ dest: 'uploads/' }); // Configuring multer to store uploaded files in the 'uploads' directory.
const app = express();
const port = 3001;

//  OpenAI API key.
const apiKey = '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';

/*
The segmentation strategy splits the SRT content into segments based on double newline characters (\n\n). 
This method is designed to work well with the structure of SRT files, 
where each subtitle entry is separated from the next by a blank line. 
*/


async function processContentInSegments(srtContent) {
    // Parse the SRT content into entries
    const entries = parseSrtContent(srtContent);
    
    // Group entries for processing
    const groups = groupEntriesForProcessing(entries);

    // Process each group with the GPT API or another service
    const processedGroups = await Promise.all(groups.map(async group => {
        try {
            // Example: Sending group to GPT API
            const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                model: "gpt-3.5-turbo",
                messages: [{
                    role: "system",
                    content: "Convert the following SRT content into HTML format. Use HTML styling to format the content as necessary. Continue until whole file is processed."
                }, {
                    role: "user",
                    content: group // The grouped SRT entries
                }]
            }, {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            return response.data.choices[0].message.content; // Processed group content
        } catch (error) {
            console.error('Error processing group with GPT:', error);
            return group; // Return the original group in case of error
        }
    }));

    // Reassemble the processed groups back into a single HTML content
    return processedGroups.join('\n\n'); // Adjust joining logic if necessary
}


function parseSrtContent(srtContent) {
    // Split the content into blocks by two newlines, representing individual subtitles
    const entries = srtContent.trim().split('\n\n');

    // Each entry is a block consisting of an index, timestamp, and subtitle text
    return entries.map(entry => {
        const lines = entry.split('\n');
        return {
            index: lines[0],
            timestamp: lines[1],
            text: lines.slice(2).join(' '),
        };
    });
}

function groupEntriesForProcessing(entries, maxCharsPerGroup = 1000) {
    let groups = [];
    let currentGroup = [];
    let currentChars = 0;

    entries.forEach(entry => {
        // Approximate characters for the entry
        const entryChars = entry.timestamp.length + entry.text.length + 10; // Add some buffer for newline characters and indices

        // If adding this entry would exceed the maxCharsPerGroup, start a new group
        if (currentChars + entryChars > maxCharsPerGroup && currentGroup.length > 0) {
            groups.push(currentGroup);
            currentGroup = [];
            currentChars = 0;
        }

        // Add the entry to the current group
        currentGroup.push(entry);
        currentChars += entryChars;
    });

    // Add the last group if it's not empty
    if (currentGroup.length > 0) {
        groups.push(currentGroup);
    }

    // Convert groups back into SRT blocks
    return groups.map(group => group.map(entry => `${entry.index}\n${entry.timestamp}\n${entry.text}`).join('\n\n'));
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
