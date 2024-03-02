import React from 'react';
import '../App.css';
import OptionButton from './OptionButton';

const MainComponent = () => {
  const languageOptions = ['English', 'Spanish'];
  const styleOptions = ['News 1', 'Documentary 2', 'Jerry 3'];

  return (
    <div className="MainComponent">
      <h1>Upload a File (.scc or .srt)</h1>
      <h4>Options:</h4>
      <OptionButton name="Select Language" options={languageOptions} />
      <OptionButton name="Select Style" options={styleOptions} />
    </div>
  );
};

export default MainComponent;
