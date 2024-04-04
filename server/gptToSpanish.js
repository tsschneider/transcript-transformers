const express = require('express');
const multer = require('multer');
const axios = require('axios');
const fs = require('fs').promises; // Use the promises-based version of the fs module for async/await
const app = express();
const port = 3001;
const upload = multer({ dest: 'uploads/' });


//  OpenAI API key.
const apiKey = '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';


app.post('/translate-html-to-spanish', upload.single('file'), async (req, res) => {
    const htmlFilePath = req.file.path;

    try {
        const htmlContent = await fs.readFile(htmlFilePath, 'utf-8');
        const translatedHtmlContent = await translateHtmlContent(htmlContent, 'es');
        res.send(translatedHtmlContent);
    } catch (error) {
        console.error('An error occurred during translation:', error);
        res.status(500).send('Translation failed');
    } finally {
        // Clean up the uploaded file
        await fs.unlink(htmlFilePath);
    }
});

async function translateHtmlContent(htmlContent, targetLanguage) {
    // Split into segments of <= 1000 characters
    const segments = htmlContent.match(/.{1,1000}/g) || [];

    // Map each segment to a Promise of an API call
    const translationPromises = segments.map(segment => axios.post('https://api.openai.com/v1/chat/completions', {
        model: "gpt-3.5-turbo",
        messages: [{
            role: "system",
            content: `Translate the following html text into Spanish while keeping html style as neccessary:`
        }, {
            role: "user",
            content: segment
        }]
    }, {
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        }
    }).then(response => response.data.choices[0].message.content)
      .catch(error => {
          console.error('Error translating segment:', error);
          return ''; // Return an empty string or handle the error as appropriate
      }));

    // Wait for all the Promises to resolve and concatenate the results
    const translatedSegments = await Promise.all(translationPromises);
    return translatedSegments.join('');
}


app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port} in gptToSpanish.js`);
});
