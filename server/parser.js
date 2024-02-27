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
        let htmlContent = '<html>\n<head><meta charset="UTF-8"></head>\n<body>\n';

        captions.forEach(({ timecode, text }) => {
            htmlContent += `<p>${timecode}<br>${text}</p>\n`;
        });

        htmlContent += '</body>\n</html>';

        fs.writeFile(outputFile, htmlContent, 'utf8', (err) => {
            if (err) {
                console.error("Error writing file:", err);
                return;
            }
            console.log('HTML File has been saved.');
        });
    });
}

function parseSrtData(srtData) {
    // Split the data into blocks by empty lines
    const blocks = srtData.split(/\r?\n\r?\n/);
    
    return blocks.map(block => {
        // Split each block into lines
        const lines = block.split(/\r?\n/);
        if (lines.length < 3) return null; // Invalid block

        // Extract the timecode and text
        const timecode = lines[1];
        const text = lines.slice(2).join('<br>'); // Join subtitle lines with <br> for HTML

        return { timecode, text };
    }).filter(Boolean); // Remove any null entries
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
