import React, { useEffect, useState } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import FileUpload from './FileUpload';
import DownloadButton from './DownloadButton';
import PreviewButton from './PreviewButton';
import ClearFileButton from './ClearFileButton';
import LoadingAndDoneComponent from './LoadingAndDoneComponent';


const MainComponent = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [parseType, setParseType] = useState('HTML');
  const [isVerbatim, setIsVerbatim] = useState(true);
  const [fileContent, setFileContent] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const [isNews, setIsNews] = useState(false); 
  const [language, setLanguage] = useState("English");

  function handleUploadFile(uploadedFile){
    setIsLoading(true);
    setUploadedFile(uploadedFile);
  };
  
  function handleTranscribe(fileContent) {
    setFileContent(fileContent);
  }
  function handleFileName(fileName) {
    setFileName(fileName);
  }

  function handleFileTypeSelector(fileType){
    setParseType(fileType);
  };

  function handleVerbatimSelector(verbatimOption){
    if(verbatimOption === 'No') {
      setIsVerbatim(false);
    }
    else{
      setIsVerbatim(true);
    }
  };

  function handleStyleSelector(styleOption){
    if(styleOption === 'Video') {
      setIsNews(false);
    }
    else {
      setIsNews(true);    
    }
  };

  function handleLanguageSelector(languageOption){
    if(languageOption === 'English') {
      setLanguage('English');
    }
    else {
      setLanguage(languageOption);
    }
  };

  function handleClearFile() {
    setIsLoading(false);
    setUploadedFile(null);
    setFileContent('');
    window.location.reload();
  };

  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News', 'Video'];
  const fileTypeOptions = ['HTML', 'TXT', 'JSON'];
  const verbatimOptions = ['Yes', 'No'];

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h2>Options:</h2>
      <div className="options-container">
        <OptionButton name="Select Language" options={languageOptions} onOptionSelect={handleLanguageSelector}/>
        <OptionButton name="Select Style" options={styleOptions} onOptionSelect={handleStyleSelector}/>
        <OptionButton name="Select Output File Type" options={fileTypeOptions} onOptionSelect={handleFileTypeSelector}/>
        <OptionButton name="Verbatim" options={verbatimOptions} onOptionSelect={handleVerbatimSelector}/>
      </div>
      <div>
        <FileUpload uploadFileName={handleFileName} onFileUploaded={handleUploadFile} language={language} parseType={parseType} isVerbatim={isVerbatim} isNews={isNews}/>
        
        <div className="bottom-section">
          {isLoading && <LoadingAndDoneComponent fileContent={fileContent} />}
          
          {fileContent && (
            <div className="buttons-container">
              <ClearFileButton onClearFile={handleClearFile} />
              <PreviewButton parsedFileContent={fileContent} />
              <DownloadButton fileName={fileName} parseType={parseType} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainComponent;
