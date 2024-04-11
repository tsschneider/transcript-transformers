import React, { useState } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import FileUpload from './FileUpload';
import DownloadButton from './DownloadButton';
import PreviewButton from './PreviewButton';
import ClearFileButton from './ClearFileButton';
import LoadingAndDoneComponent from './LoadingAndDoneComponent';
import TranscribeButton from './TranscribeButton'; 

const MainComponent = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [parseType, setParseType] = useState('HTML');
  const [isVerbatim, setIsVerbatim] = useState(true);
  const [fileContent, setFileContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTranscriptionDone, setIsTranscriptionDone] = useState(false); // State to track transcription completion
  const [parseStyle, setParseStyle] = useState('Video');
  const [language, setLanguage] = useState("English");

  function handleUploadFile(uploadedFile){
    setUploadedFile(uploadedFile);
    setIsTranscriptionDone(false); // Reset transcription state
  };
  
  function handleTranscribe(fileContent) {
    setFileContent(fileContent);
    setIsLoading(false);
    setIsTranscriptionDone(true); // Set transcription as done
  }

  function handleFileName(fileName) {
    setFileName(fileName);
  }

  function handleFileTypeSelector(fileType){
    setParseType(fileType);
  };

  function handleVerbatimSelector(verbatimOption){
    setIsVerbatim(verbatimOption === 'Yes');
  };

  function handleStyleSelector(styleOption){
    setParseStyle(styleOption);
  };

  function handleLanguageSelector(languageOption){
    setLanguage(languageOption);
  };

  function handleClearFile() {
    setIsLoading(false);
    setUploadedFile(null);
    setFileContent('');
    setIsTranscriptionDone(false);
    window.location.reload();
  };

  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News', 'Video', 'Compact'];
  const fileTypeOptions = ['HTML', 'TXT', 'JSON'];
  const verbatimOptions = ['Yes', 'No'];

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h2>Options:</h2>
      <div className="options-container">
        <OptionButton name="Select Output File Type" options={fileTypeOptions} onOptionSelect={handleFileTypeSelector}/>
        <OptionButton name="Select Style" options={styleOptions} onOptionSelect={handleStyleSelector}/>
        <OptionButton name="Verbatim" options={verbatimOptions} onOptionSelect={handleVerbatimSelector}/>
        <OptionButton name="Select Language" options={languageOptions} onOptionSelect={handleLanguageSelector}/>
      </div>
      <FileUpload uploadFileName={handleFileName} onFileUploaded={handleUploadFile} language={language} parseType={parseType} isVerbatim={isVerbatim} parseStyle={parseStyle}/>
      
      <div className="bottom-section">
        
        {isLoading && <LoadingAndDoneComponent fileContent={fileContent} />}

        {uploadedFile && (
          <TranscribeButton
            uploadedFile={uploadedFile}
            onTranscribe={handleTranscribe}
            onStartLoading={() => setIsLoading(true)}
            language={language}
            parseStyle={parseStyle}
            parseType={parseType}
            isVerbatim={isVerbatim}
          />
        )}
        
        {isTranscriptionDone && (
          <div className="buttons-container">
            <ClearFileButton onClearFile={handleClearFile} />
            <PreviewButton parsedFileContent={fileContent} />
            <DownloadButton fileName={fileName} parseType={parseType} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MainComponent;
