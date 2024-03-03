import React from "react";
import "./App.css";
import MainComponent from './components/MainComponent';
import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <Header />
      <MainComponent />
    </div>
  );
}

export default App;