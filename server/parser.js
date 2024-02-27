const fs = require('fs');

// Function to convert SCC to HTML
// Note: This function assumes you have a way to parse SCC files in JavaScript
function sccToHtml(inputFile, outputFile) {
    fs.readFile(inputFile, 'utf8', (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return;
        }

        // Parse the SCC data
        // This is where you need to implement or use a library for SCC parsing
        const captions = parseSccData(data);

        // Start writing the HTML content
        let htmlContent = '<html>\n<body>\n';

        // Loop through captions and append them to the HTML content
        captions.forEach(caption => {
            htmlContent += `<p>${caption.text}</p>\n`;
        });

        htmlContent += '</body>\n</html>';

        // Write the HTML content to a file
        fs.writeFile(outputFile, htmlContent, 'utf8', (err) => {
            if (err) {
                console.error("Error writing file:", err);
                return;
            }
            console.log('File has been saved.');
        });
    });
}

// Placeholder for SCC parsing function
// You'll need to implement this based on your specific requirements or find a suitable library
function parseSccData(sccData) {
    // Implement SCC parsing logic here
    // For now, this is a placeholder that returns an empty array
    return [];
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

function srtToHtml(inputFile, outputFile) {
    fs.readFile(inputFile, 'utf8', (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return;
        }

        const captions = parseSrtData(data);
        let htmlContent = '<html>\n<body>\n';

        captions.forEach(({ timecode, text }) => {
            htmlContent += `<p>${timecode}<br>${text}</p>\n`;
        });

        htmlContent += '</body>\n</html>';

        fs.writeFile(outputFile, htmlContent, 'utf8', (err) => {
            if (err) {
                console.error("Error writing file:", err);
                return;
            }
            console.log('File has been saved.');
        });
    });
}

// Example usage
const inputFile = "2BAW0101HDST.srt";
const outputFile = "sample1_srt.html";

//sccToHtml(inputFile, outputFile);
srtToHtml(inputFile, outputFile);
