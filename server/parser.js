const fs = require('fs');
const captions = require('node-captions');

function sccToSrt(sccFilePath, srtFilePath, callback) {
    captions.scc.read(sccFilePath, {}, function (err, data) {
        if (err) {
            return callback(err);
        }
        const srtData = captions.srt.generate(captions.scc.toJSON(data));
        fs.writeFile(srtFilePath, srtData, (err) => {
            if (err) {
                return callback(err);
            }
            console.log('SRT file has been saved.');
            callback(null, srtFilePath);
        });
    });
}

function srtToHtml(inputFile, outputFile) {
    fs.readFile(inputFile, 'utf8', (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return;
        }

        const captions = parseSrtData(data);

        fs.writeFile(outputFile, captions, 'utf8', (err) => {
            if (err) {
                console.error("Error writing file:", err);
                return;
            }
            console.log('HTML File has been saved.');
        });
    });
}

function parseSrtData(srtData) {
    const blocks = srtData.split(/\r?\n\r?\n/);

    let formattedText = '';
    let previousSpeaker = '';
    let currentDialogue = '';
    let isNewSentence = false;

    blocks.forEach(block => {
        const lines = block.split(/\r?\n/);
        if (lines.length < 3) return;

        lines.slice(2).forEach(line => {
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


// test usage
const inputFile_srt = "2BAW0101HDST.srt";
const outputFile_srt = "sample1_srt.html";
srtToHtml(inputFile_srt, outputFile_srt);

// test usage
const inputFile_scc = "2BAW0101HDST.scc";
const intermedFile_srt = "2BAW0101HDST_copy.srt";
const outputFile_scc = "sample1_scc.html";
sccToSrt(inputFile_scc, intermedFile_srt, (err, srtFilePath) => {
    if (err) {
        console.error("Error converting SCC to SRT:", err);
        return;
    }
    srtToHtml(srtFilePath, outputFile_scc);
});
