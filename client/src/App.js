import React from "react";
import "./App.css";
import MainComponent from './components/MainComponent';
import Header from './components/Header';

function App() {
  return (
    <div className="App">
      <Header />
      <MainComponent />
    </div>
  );
}

export default App;