import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Portfolio from './components/Portfolio';
import NoData from './components/NoData';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/experimentals" element={<NoData />} />
          <Route path="/stock-archives" element={<NoData />} />
          <Route path="/refer-a-friend" element={<NoData />} />
          <Route path="/subscription" element={<NoData />} />
          <Route path="/account" element={<NoData />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
