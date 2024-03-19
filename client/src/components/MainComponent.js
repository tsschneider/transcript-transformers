import React, { useState } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import FileUpload from './FileUpload';
import DownloadButton from './DownloadButton';
import PreviewButton from './PreviewButton';
import ClearFileButton from './ClearFileButton';
import LoadingAndDoneComponent from './LoadingAndDoneComponent';


const MainComponent = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isHTML, setIsHTML] = useState(true);
  const [isVerbatim, setIsVerbatim] = useState(true);
  const [fileContent, setFileContent] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Loading state

  function handleParsedFileContent(fileContent){
    setIsLoading(true);
    setFileContent(fileContent);
  };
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
  }
  function handleClearFile() {
    setIsLoading(false);
    setUploadedFile(null);
    setFileContent('');
    window.location.reload();
  }

  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News', 'Video'];
  const fileTypeOptions = ['HTML', 'txt'];
  const verbatimOptions = ['Yes', 'No'];

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h4>Options:</h4>
      <div className="options-container">
        <OptionButton name="Select Language" options={languageOptions} />
        <OptionButton name="Select Style" options={styleOptions} />
        <OptionButton name="Select Output File Type" options={fileTypeOptions} onOptionSelect={handleFileTypeSelector}/>
        <OptionButton name="Verbatim" options={verbatimOptions} onOptionSelect={handleVerbatimSelector}/>
      </div>
      <div>
        <FileUpload onFileUploaded={handleParsedFileContent} isHTML={isHTML} isVerbatim={isVerbatim}/>
        
        <div className="bottom-section">
          {isLoading && <LoadingAndDoneComponent fileContent={fileContent} />}
          
          {fileContent && (
            <div className="buttons-container">
              <ClearFileButton onClearFile={handleClearFile} />
              <PreviewButton parsedFileContent={fileContent} />
              <DownloadButton uploadedFile={uploadedFile} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainComponent;
