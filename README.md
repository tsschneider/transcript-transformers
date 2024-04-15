# Transcript Transformers

### Link to repository
https://github.com/iliyasned/transcript-transformers

### SCC/SRT to HTML/TXT/JSON automation tool for PBS WI

### PBS Wisconsin:
- As a public media organization, PBS Wisconsin aims to create media content for all people across Wisconsin. That means ensuring that our content online is accessible to everyone.
- https://pbswisconsin.org/
  

### Project Overview:
- an automated process that takes existing video caption files and converts them into easy-to-read, accessible HTML / text / JSON transcripts.
- Project accepts .scc or .srt files only.
- Project takes in caption file from user and sends it to the parser.
- The parser then sends back the transcript to the user to preview, reparse, or download.

### What Works and What Does Not:
- The frontend is fully connected to the backend so main features of the app work as expected.
- The parser fully parses caption files as needed based on user's choices.
- Able to parse to HTML, JSON, or text files.
- OpenAI GPT4.0 integration isn't properly working so no Spanish translation or guideline reference.

### What we would work on next
- Integration of GPT4.0 to allow Spanish translation and guideline reference.
- Integrating JSON time stamped files into the HTML preview so user can hover over each sentence and see when it was said within the video.

### Tech Stack:
- Backend: Node.js, Express.js
- Frontend: React.js

### Dependencies:
- Node-Captions
- Promisify
- Cors
- Multer
- Axios
- IOCheckmarkDoneSharp
- TailSpin
- ReactDropzone
- React-Bootstrap

### How to Setup:
 1. Pull this repository to your machine/VM
 2. Make sure you have Node installed on your machine using 'node -v', if not found, install using 'npm install -g npm'
 3. Run 'npm install' in the base directory
 4. Run 'npm install' in the /client directory
 5. To start the backend run 'npm start' in the base directory
 6. To start the frontend app run 'npm start' in the /client directory
