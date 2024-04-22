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

//main function to convert scc/srt to html/txt/json
function parse(inputFile, parseType = 'html', isVerbatim, parseStyle = 'Video') {
    return new Promise((resolve, reject) => {
        const fileExtension = inputFile.split('.').pop();
        parseType = parseType.toLowerCase();
        const outputFile = inputFile.replace(/\.[^/.]+$/, '') + '.' + (parseType);
        if (fileExtension === 'scc') {
            sccToSrt(inputFile, (err, srtData) => {
                if (err) {
                    console.error("Error converting SCC to SRT:", err);
                    reject(err);
                } else {
                    let data;
                    switch (parseType) {
                        case 'txt':
                            data = parseSrtData(srtData, isVerbatim, parseStyle);
                            if(parseStyle === 'Compact'){
                                data = convertToCompactStyle(data);
                            }
                            data = data.replace(/<.*?>/g, '');                            
                            data = data.replace(/[ ]+/g, ' ');
                            break;
                        case 'json':
                            data = parseSrtToJson(srtData, isVerbatim);
                            break;
                        default:
                            data = parseSrtData(srtData, isVerbatim, parseStyle);
                            if(parseStyle === 'Compact'){
                                data = convertToCompactStyle(data);
                            }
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
                    let data;
                    switch (parseType) {
                        case 'txt':
                            data = parseSrtData(srtData, isVerbatim, parseStyle);
                            if(parseStyle === 'Compact'){
                                data = convertToCompactStyle(data);
                            }
                            data = data.replace(/<.*?>/g, '');                            
                            data = data.replace(/[ ]+/g, ' ');
                            break;
                        case 'json':
                            data = parseSrtToJson(srtData, isVerbatim);
                            break;
                        default:
                            data = parseSrtData(srtData, isVerbatim, parseStyle);
                            if(parseStyle === 'Compact'){
                                data = convertToCompactStyle(data);
                            }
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

//helper function to parse srt data to json (timestamps and text)
function parseSrtToJson(srtData, isVerbatim) {
    const blocks = srtData.split(/\r?\n\r?\n/);
    const jsonOutput = [];

    blocks.forEach(block => {
        const lines = block.split(/\r?\n/);
        if (lines.length < 3) return;

        const timestamp = lines[1];
        let text = lines.slice(2).join(' ').trim();

        if (!isVerbatim) {
            text = filterFillerWords(text);
        }

        jsonOutput.push({ timestamp, text });
    });

    return JSON.stringify(jsonOutput, null, 2);
}

function convertToCompactStyle(htmlContent) {
    const lines = htmlContent.split('<br><br>\n\n');
    let compactedContent = '';
    let paragraphContent = '';

    lines.forEach(line => {
        if (line.startsWith('<strong>') || line.startsWith('<em>') || line.trim().startsWith('-')) {
            if (paragraphContent) {
                compactedContent += `${paragraphContent.trim()}<br><br>\n\n`;
                paragraphContent = '';
            }
            compactedContent += `${line}<br><br>\n\n`;
        } else {
            paragraphContent += `${line} `;
        }
    });

    if (paragraphContent) {
        compactedContent += `${paragraphContent.trim()}<br><br>\n\n`;
    }

    return compactedContent;
}

function filterFillerWords(text) {
    const fillerWordsRegex = /\b(uhm|uh|hmm)\b/gi;
    text = text.replace(fillerWordsRegex, '');
    text = text.replace('gonna', 'going to');
    text = text.replace('wanna', 'want to');
    return text;
}

//helper function to parse srt data
function parseSrtData(srtData, isVerbatim, parseStyle) {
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

            // Handle descriptions in square brackets
            if (line.includes('[') && line.includes(']')) {
                let index = line.indexOf('[');
                if (currentDialogue) {
                    formattedText += `${currentDialogue.trim()}<br><br>\n\n`;
                    currentDialogue = '';
                }
                if (index !== 0) {
                    line = line.replace(/\[(.*?)\]/g, '<br><br>\n\n<em>[$1]</em>');
                }
                else {
                    line = line.replace(/\[(.*?)\]/g, '<em>[$1]</em>');
                }
                formattedText += `${line}<br><br>\n\n`;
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

            //if continuation of previous sentence, add a space at the beginning
            if (line.match(/^[a-zA-Z]/) && !line.match(/^- (.*?):/) && !line.startsWith('[') && !line.startsWith('-')) {
                line = ' ' + line;
            }

            // Append line to current dialogue, considering punctuation inside quotations
            const replacedLine = line.replace(/(?<!\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St)\.)([.?!]["”]?)\s/g, '$1<br><br>\n\n');
            currentDialogue += isNewSentence ? replacedLine : line + ' ';

            // Check if it's the end of the sentence, considering punctuation inside quotations
            if (/[\.\?!]["”]?\s*$/.test(line)) {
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
                }
                line = line.substring(speakerMatch[0].length).trim();
                if (parseStyle === 'News') {
                    // Add a new line after the speaker name for 'News' styling
                    currentDialogue = `<strong>${speaker}</strong>: <br><br>\n\n${line} `;
                }
                else{
                    currentDialogue = `<strong>${speaker}</strong>: ${line} `;
                }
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