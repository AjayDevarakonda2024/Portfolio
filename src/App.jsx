
import React from 'react';
import NavBar from './Components/NavBar/NavBar';
import Home from './Components/Home/Home';
import './App.css';
import PortfolioSections from './Components/PortfolioSections/PortfolioSections';

const App = () => {
  return (
    <div className="app">
      <NavBar />
      <Home />
      <PortfolioSections />
    </div>
  );
};

export default App;
