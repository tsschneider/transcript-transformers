const fs = require('fs');
const util = require('util');
const writeFileAsync = util.promisify(fs.writeFile);
const captions = require('node-captions');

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
function parse(inputFile, isHTML, isVerbatim, isNews) {
    return new Promise((resolve, reject) => {
        const fileExtension = inputFile.split('.').pop();
        const outputFile = inputFile.replace(/\.[^/.]+$/, '') + (isHTML ? '.html' : '.txt');
        if (fileExtension === 'scc') {
            sccToSrt(inputFile, (err, srtData) => {
                if (err) {
                    console.error("Error converting SCC to SRT:", err);
                    reject(err);
                } else {
                    let data = parseSrtData(srtData, isVerbatim, isNews);
                    if (!isHTML) {
                        data = data.replace('\n\n', '');
                        //data = data.replace(/<br>/g, '\n');
                        data = data.replace(/<.*?>/g, '');
                    }
                    writeFileAsync(outputFile, data, 'utf8')
                        .then(() => {
                            resolve(outputFile)
                            console.log('File has been saved:', outputFile);
                        })
                        .catch(reject);
                }
            });
        } else if (fileExtension === 'srt') {
            fs.readFile(inputFile, 'utf8', (err, srtData) => {
                if (err) {
                    console.error("Error reading file:", err);
                    reject(err);
                } else {
                    let data = parseSrtData(srtData, isVerbatim, isNews);
                    if (!isHTML) {
                        data = data.replace('\n\n', '');
                        //data = data.replace(/<br>/g, '\n');
                        data = data.replace(/<.*?>/g, '');
                    }
                    writeFileAsync(outputFile, data, 'utf8')
                        .then(() => {
                            resolve(outputFile)
                            console.log('File has been saved:', outputFile);
                        })
                        .catch(reject);
                }
            });
        } else {
            const error = new Error("Unsupported file format.");
            console.error(error);
            reject(error);
        }
    });
}

function filterFillerWords(text) {
    const fillerWordsRegex = /\b(uhm|uh|hmm)\b/gi;
    text = text.replace(fillerWordsRegex, '');
    text = text.replace('gonna', 'going to');
    text = text.replace('wanna', 'want to');
    return text;
}

//helper function to parse srt data
function parseSrtData(srtData, isVerbatim, isNews) {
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
                    formattedText += `${currentDialogue.trim()}<br><br>\n\n`;
                    currentDialogue = '';
                }
                formattedText += `<em>${line}</em><br><br>\n\n`;
                previousSpeaker = '';
                isNewSentence = false;
                return;
            }

            // Check for new sentence starting with a hyphen
            if (line.startsWith('-') && !line.match(/^- (.*?):/)) {
                if (currentDialogue) {
                    formattedText += `${currentDialogue.trim()}<br><br>\n\n`;
                    currentDialogue = '';
                }
                isNewSentence = true;
            }

            // Append line to current dialogue
            if (isNewSentence) {
                currentDialogue += line.replace(/(?<!\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St)\.)([.?!])\s/g, '$1<br><br>\n\n') + ' ';
            } else {
                currentDialogue += line + ' ';
            }

            // Check if it's the end of the sentence
            if (/[\.\?!]$/.test(line)) {
                formattedText += `${currentDialogue.trim()}<br><br>\n\n`;
                currentDialogue = '';
                isNewSentence = false;
            }

            // Check for new speaker
            const speakerMatch = line.match(/^- (.*?):/);
            if (speakerMatch) {
                let speaker = speakerMatch[1].trim();
                if (speaker !== previousSpeaker) {
                    previousSpeaker = speaker;
                    if (isNews) {
                        // Add a new line after the speaker name for 'News' styling
                        currentDialogue += '<br>';
                    }
                }
                line = line.substring(speakerMatch[0].length).trim();
                currentDialogue += `<strong>${speaker}</strong>: ${line} `;
            }
        });
    });

    // Add the final dialogue to the formatted text
    if (currentDialogue) {
        formattedText += `${currentDialogue.trim()}<br><br>\n\n`;
    }

    return formattedText;
}


module.exports = {
    parse
};