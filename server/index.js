const fs = require('fs');
const path = require('path');
const express = require("express");
const parser = require("./parser");
const cors = require('cors');
const multer = require('multer');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'server/uploads'); // Specify the destination directory
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname); // Use the original file name
    }
});

const upload = multer({ storage: storage });

const PORT = process.env.PORT || 3001;

const app = express();

app.use(cors());

app.use(express.json());

// Have Node serve the files for our built React app
app.use(express.static(path.resolve(__dirname, '../client/build')));

// Handle GET requests to /api route
app.get("/api", (req, res) => {
    res.json({ message: "Hello from server!" });
});

// Handle file upload POST request
app.post("/api/parse", upload.single('file'),(req, res) => {
    const inputFile = req.file.path;
    const { isHTML, isVerbatim, isNews } = req.body;
    const isHTMLBool = (isHTML === "true")
    const isVerbatimBool = (isVerbatim === "true")
    const isNewsBool = (isNews === "true");

    parser.parse(inputFile, isHTMLBool, isVerbatimBool, isNewsBool)
        .then(parsedFilePath => {
            const absolutePath = path.resolve(parsedFilePath);

            console.log(absolutePath);
            res.sendFile(absolutePath);
        })
        .catch(error => {
            console.error('Error parsing file:', error);
            res.status(500).json({ error: 'Error parsing file' });
        });
});

// All other GET requests not handled before will return our React app
app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client/build', 'index.html'));
});
  
app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
});


