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
  const [isHTML, setIsHTML] = useState(true);
  const [isVerbatim, setIsVerbatim] = useState(true);
  const [fileContent, setFileContent] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const [isNews, setIsNews] = useState(true); 
  const [language, setLanguage] = useState("English");

  function handleParsedFileContent(fileContent){
    setIsLoading(true);
    setFileContent(fileContent);
  };
  
  function handleFileName(fileName) {
    setFileName(fileName);
    console.log(fileName);
  }

  function handleFileTypeSelector(fileType){
    if(fileType === 'txt') {
      setIsHTML(false);
    }
    else{
      setIsHTML(true);
    }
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
  const fileTypeOptions = ['HTML', 'txt'];
  const verbatimOptions = ['Yes', 'No'];

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h4>Options:</h4>
      <div className="options-container">
        <OptionButton name="Select Language" options={languageOptions} onOptionSelect={handleLanguageSelector}/>
        <OptionButton name="Select Style" options={styleOptions} onOptionSelect={handleStyleSelector}/>
        <OptionButton name="Select Output File Type" options={fileTypeOptions} onOptionSelect={handleFileTypeSelector}/>
        <OptionButton name="Verbatim" options={verbatimOptions} onOptionSelect={handleVerbatimSelector}/>
      </div>
      <div>
        <FileUpload uploadFileName={handleFileName} onFileUploaded={handleParsedFileContent} language={language} isHTML={isHTML} isVerbatim={isVerbatim} isNews={isNews}/>
        
        <div className="bottom-section">
          {isLoading && <LoadingAndDoneComponent fileContent={fileContent} />}
          
          {fileContent && (
            <div className="buttons-container">
              <ClearFileButton onClearFile={handleClearFile} />
              <PreviewButton parsedFileContent={fileContent} />
              <DownloadButton fileName={fileName} isHTML={isHTML} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainComponent;
