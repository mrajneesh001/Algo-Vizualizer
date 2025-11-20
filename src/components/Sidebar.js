import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const [activeMenu, setActiveMenu] = useState('main');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const activeAlgorithm = useSelector((state) => state.controls.activeAlgorithm);
  const activePathfindingAlgorithm = useSelector((state) => state.pathfinder?.activeAlgorithm);

  // Handle browser back/forward buttons and route changes
  useEffect(() => {
    if (location.pathname === '/') {
      setActiveMenu('main');
      dispatch({ type: 'SET_ACTIVE_ALGORITHM', payload: null });
    } else if (location.pathname === '/sorting-algorithm') {
      setActiveMenu('sorting');
    } else if (location.pathname === '/path-finder') {
      setActiveMenu('pathfinder');
    } else {
      setActiveMenu('main');
    }
  }, [location.pathname, dispatch]);

  const handleSortingAlgorithmClick = () => {
    setActiveMenu('sorting');
    navigate('/sorting-algorithm');
  };

  const handlePathfinderClick = () => {
    setActiveMenu('pathfinder');
    navigate('/path-finder');
  };

  const renderMainMenu = () => (
    <ul>
      <li>
        <button 
          onClick={handleSortingAlgorithmClick}
          className={location.pathname === '/sorting-algorithm' ? 'active' : ''}
        >
          Sorting Algorithm
        </button>
      </li>
      <li>
        <button 
          onClick={handlePathfinderClick}
          className={location.pathname === '/path-finder' ? 'active' : ''}
        >
          Path Finder
        </button>
      </li>
    </ul>
  );

  const renderSortingMenu = () => (
    <ul>
      {['Merge Sort', 'Quick Sort', 'Selection Sort', 'Bubble Sort', 'Insertion Sort'].map((algorithm) => (
        <li key={algorithm}>
          <button
            className={activeAlgorithm === algorithm ? 'active' : ''}
            onClick={() => dispatch({ type: 'SET_ACTIVE_ALGORITHM', payload: algorithm })}
          >
            {algorithm}
          </button>
        </li>
      ))}
    </ul>
  );

  const renderPathfinderMenu = () => (
    <ul>
      {['Dijkstra', 'BFS'].map((algorithm) => (
        <li key={algorithm}>
          <button
            className={activePathfindingAlgorithm === algorithm ? 'active' : ''}
            onClick={() => dispatch({ type: 'SET_PATHFINDER_ALGORITHM', payload: algorithm })}
          >
            {algorithm}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="sidebar">
      <h2>Visualizer</h2>
      {activeMenu === 'main' 
        ? renderMainMenu() 
        : activeMenu === 'sorting'
          ? renderSortingMenu()
          : renderPathfinderMenu()
      }
    </div>
  );
}

export default Sidebar;