import React, { useState } from 'react';
import '../App.css';
import OptionButton from './OptionButton';
import FileUpload from './FileUpload';
import DownloadButton from './DownloadButton';
import PreviewButton from './PreviewButton';

const MainComponent = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isHTML, setIsHTML] = useState(true);
  const [isVerbatim, setIsVerbatim] = useState(true);
  const [fileContent, setFileContent] = useState('');

  function handleParsedFileContent(fileContent){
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
        {fileContent && (
          <>
            <div className="buttons-container">
              <PreviewButton parsedFileContent={fileContent} />
              <DownloadButton uploadedFile={uploadedFile} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MainComponent;
