import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Sidebar from './components/Sidebar';
import SortingAlgorithm from './pages/SortingAlgorithm';
import PathFinder from './pages/PathFinder';
import Home from './pages/Home';
import './App.css';

// Make store globally accessible for dynamic speed updates
window.store = store;

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <div className="sidebar-container">
            <Sidebar />
          </div>
          <div className="main-panel">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sorting-algorithm" element={<SortingAlgorithm />} />
              <Route path="/path-finder" element={<PathFinder />} />
            </Routes>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
