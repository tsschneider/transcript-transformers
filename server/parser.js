const fs = require('fs');
const captions = require('node-captions');
const path = require('path');
const express = require('express');
const multer = require('multer');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/api/upload', upload.single('file'), (req, res) => {
    console.log("connected");
    const filePath = req.file.path;
    const isHTML = req.body.isHTML === 'true'; // Convert string to boolean
    const isVerbatim = req.body.isVerbatim === 'true'; // Convert string to boolean
  
    // Call the parser function with the file path and options
    const parsedData = parse(filePath, isHTML, isVerbatim);
  
    // Return the parsed data to the front end
    res.json({ parsedData });
  });

//callback function for scc to srt conversion in node-captions
function sccToSrt(sccFilePath, callback) {
    captions.scc.read(sccFilePath, {}, function (err, data) {
        if (err) {
            return callback(err);
        }
        const srtData = captions.srt.generate(captions.scc.toJSON(data));
        callback(null, srtData);
    });
}

//main function to convert scc/srt to html
function parse(inputFile, isHTML, isVerbatim) {
    const fileExtension = inputFile.split('.').pop();
    const outputFile = inputFile.replace(/\.[^/.]+$/, '') + (isHTML ? '.html' : '.txt');
    if (fileExtension === 'scc') {
        sccToSrt(inputFile, (err, srtData) => {
            if (err) {
                console.error("Error converting SCC to SRT:", err);
                return;
            }
            const htmlData = parseSrtData(srtData, isVerbatim);
            writeToFile(outputFile, htmlData, isHTML);
        });
    } else if (fileExtension === 'srt') {
        fs.readFile(inputFile, 'utf8', (err, srtData) => {
            if (err) {
                console.error("Error reading file:", err);
                return;
            }
            const htmlData = parseSrtData(srtData, isVerbatim);
            writeToFile(outputFile, htmlData, isHTML);
        });
    } else {
        console.error("Unsupported file format.");
    }
}

function filterFillerWords(text) {
    const fillerWordsRegex = /\b(uhm|uh|hmm)\b/gi;
    text = text.replace(fillerWordsRegex, '');
    text = text.replace('gonna', 'going to');
    text = text.replace('wanna', 'want to');
    return text;
}

//helper function to parse srt data
function parseSrtData(srtData, isVerbatim) {
    const blocks = srtData.split(/\r?\n\r?\n/);

    let formattedText = '';
    let previousSpeaker = '';
    let currentDialogue = '';
    let isNewSentence = false;

    blocks.forEach(block => {
        const lines = block.split(/\r?\n/);
        if (lines.length < 3) return;

        lines.slice(2).forEach(line => {

            // Remove filler words and replace gonna/wanna if not verbatim
            if (!isVerbatim) {
                line = filterFillerWords(line);
            }

            // Handle standalone descriptions in square brackets
            if (line.startsWith('[') && line.endsWith(']')) {
                if (currentDialogue) {
                    formattedText += `${currentDialogue.trim()}<br><br>`;
                    currentDialogue = '';
                }
                formattedText += `<em>${line}</em><br><br>`;
                previousSpeaker = '';
                isNewSentence = false;
                return;
            }

            // Check for new sentence starting with a hyphen
            if (line.startsWith('-') && !line.match(/^- (.*?):/)) {
                if (currentDialogue) {
                    formattedText += `${currentDialogue.trim()}<br><br>`;
                    currentDialogue = '';
                }
                isNewSentence = true;
            }

            // Append line to current dialogue
            if (isNewSentence) {
                currentDialogue += line.replace(/(?<!\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St)\.)([.?!])\s/g, '$1<br><br>') + ' ';
            } else {
                currentDialogue += line + ' ';
            }

            // Check if it's the end of the sentence
            if (/[\.\?!]$/.test(line)) {
                formattedText += `${currentDialogue.trim()}<br><br>`;
                currentDialogue = '';
                isNewSentence = false;
            }

            // Check for new speaker
            const speakerMatch = line.match(/^- (.*?):/);
            if (speakerMatch) {
                let speaker = speakerMatch[1].trim();
                if (speaker !== previousSpeaker) {
                    previousSpeaker = speaker;
                }
                line = line.substring(speakerMatch[0].length).trim();
                currentDialogue = `<strong>${speaker}</strong>: ${line} `;
            }
        });
    });

    // Add the final dialogue to the formatted text
    if (currentDialogue) {
        formattedText += `${currentDialogue.trim()}<br><br>`;
    }

    return formattedText;
}

function writeToFile(outputFile, data, isHTML) {
    if (!isHTML) {
        data = data.replace(/<br>/g, '\n');
        data = data.replace(/<.*?>/g, '');
        fs.writeFile(outputFile, data, 'utf8', (err) => {
            if (err) {
                console.error("Error writing file:", err);
                return;
            }
            console.log('Text file has been saved.');
        });
        return;
    }
    fs.writeFile(outputFile, data, 'utf8', (err) => {
        if (err) {
            console.error("Error writing file:", err);
            return;
        }
        console.log('HTML file has been saved.');
    });
}

module.exports = router;


let verbatim = true;
let html = true;

// test usage srt
// const inputFile_srt = "2BAW0101HDST.srt";
// parse(inputFile_srt, html, verbatim);

// test usage scc
let inputFile = "2BAW0101HDST.scc";
parse(inputFile, html, verbatim);
// test usage txt
html = false;
verbatim = false;
parse(inputFile, html, verbatim);
