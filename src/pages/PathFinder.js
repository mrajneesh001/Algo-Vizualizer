import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import dijkstra, { stopDijkstra } from '../algorithms/dijkstra';
import bfs, { stopBFS } from '../algorithms/bfs';
import './PathFinder.css';

function PathFinder() {
  const dispatch = useDispatch();
  const gridRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const { 
    grid,
    gridHeight,
    gridWidth,
    startNode,
    endNode,
    activeAlgorithm,
    isRunning,
    visitedNodes,
    shortestPath,
    walls,
    isMousePressed,
    isPlacingStart,
    isPlacingEnd,
    minWeight = 1,
    maxWeight = 10
  } = useSelector((state) => state.pathfinder || {});

  // Stop algorithms and reset grid when activeAlgorithm changes
  useEffect(() => {
    // Stop all running algorithms
    stopDijkstra();
    stopBFS();
    
    // Reset running state
    dispatch({ type: 'SET_PATHFINDER_RUNNING', payload: false });
    
    // Clear path visualization
    dispatch({ type: 'CLEAR_PATH' });
    
    // Generate new grid when algorithm changes
    if (gridWidth > 0 && gridHeight > 0) {
      const newGrid = [];
      for (let row = 0; row < gridHeight; row++) {
        const currentRow = [];
        for (let col = 0; col < gridWidth; col++) {
          const randomWeight = Math.floor(Math.random() * (maxWeight - minWeight + 1)) + minWeight;
          currentRow.push({
            row,
            col,
            isStart: row === startNode.row && col === startNode.col,
            isEnd: row === endNode.row && col === endNode.col,
            isWall: false,
            isVisited: false,
            distance: Infinity,
            previousNode: null,
            weight: randomWeight
          });
        }
        newGrid.push(currentRow);
      }
      dispatch({ type: 'SET_PATHFINDER_GRID', payload: newGrid });
    }
  }, [activeAlgorithm, gridWidth, gridHeight, startNode, endNode, minWeight, maxWeight, dispatch]);

  // Add global mouse event listeners for proper drag handling
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      dispatch({ type: 'SET_MOUSE_PRESSED', payload: false });
      dispatch({ type: 'SET_PLACING_START', payload: false });
      dispatch({ type: 'SET_PLACING_END', payload: false });
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [dispatch]);

  useEffect(() => {
    // Only update available dimensions for rendering, don't change grid size
    const updateDimensions = () => {
      if (gridRef.current) {
        const containerRect = gridRef.current.getBoundingClientRect();
        const containerPadding = 10; // 5px padding on each side of container
        const gridPadding = 10; // 5px padding on each side of grid
        const availableWidth = containerRect.width - containerPadding - gridPadding;
        const availableHeight = containerRect.height - containerPadding - gridPadding;
        setDimensions({ width: availableWidth, height: availableHeight });
      }
    };

    updateDimensions();
    // Use requestAnimationFrame for smoother updates
    const handleResize = () => {
      requestAnimationFrame(updateDimensions);
    };
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      stopDijkstra();
      stopBFS();
    };
  }, []);

  // Calculate dynamic cell size to fill the available space completely
  const getCellSize = () => {
    if (dimensions.width === 0 || dimensions.height === 0) return { width: 30, height: 30 };
    
    // Account for gaps between cells
    const gapTotalWidth = (gridWidth - 1) * 1; // 1px gap between cells
    const gapTotalHeight = (gridHeight - 1) * 1; // 1px gap between cells
    const availableWidth = dimensions.width - gapTotalWidth;
    const availableHeight = dimensions.height - gapTotalHeight;
    
    // Calculate cell size for each dimension independently to maximize space usage
    const cellWidth = availableWidth / gridWidth;
    const cellHeight = availableHeight / gridHeight;
    
    // Constrain to reasonable sizes
    const finalWidth = Math.max(Math.min(cellWidth, 80), 10);
    const finalHeight = Math.max(Math.min(cellHeight, 80), 10);
    
    // Return square cells using the smaller dimension for consistency
    const cellSize = Math.min(finalWidth, finalHeight);
    return cellSize;
  };

  // Add global mouse events to handle dragging outside grid
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      dispatch({ type: 'SET_MOUSE_PRESSED', payload: false });
      dispatch({ type: 'SET_PLACING_START', payload: false });
      dispatch({ type: 'SET_PLACING_END', payload: false });
      
      // Re-enable text selection
      document.body.style.userSelect = '';
    };
    
    const handleGlobalMouseMove = (e) => {
      if (isMousePressed) {
        // Prevent text selection during drag
        e.preventDefault();
        document.body.style.userSelect = 'none';
      }
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    document.addEventListener('mousemove', handleGlobalMouseMove);
    
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      // Restore text selection
      document.body.style.userSelect = '';
    };
  }, [isMousePressed, dispatch]);

  const createGrid = useCallback(() => {
    const newGrid = [];
    for (let row = 0; row < gridHeight; row++) {
      const currentRow = [];
      for (let col = 0; col < gridWidth; col++) {
        // Generate random weight within user-defined range
        const randomWeight = Math.floor(Math.random() * (maxWeight - minWeight + 1)) + minWeight;
        currentRow.push({
          row,
          col,
          isStart: row === startNode.row && col === startNode.col,
          isEnd: row === endNode.row && col === endNode.col,
          isWall: false,
          isVisited: false,
          distance: Infinity,
          previousNode: null,
          weight: randomWeight // Random weight within user range
        });
      }
      newGrid.push(currentRow);
    }
    dispatch({ type: 'SET_PATHFINDER_GRID', payload: newGrid });
    dispatch({ type: 'CLEAR_PATH' });
  }, [gridHeight, gridWidth, minWeight, maxWeight, startNode.row, startNode.col, endNode.row, endNode.col, dispatch]);

  // Create grid when dimensions or weights change (stop algorithms if running)
  useEffect(() => {
    if (gridWidth > 0 && gridHeight > 0) {
      // Stop all running algorithms when grid dimensions or weights change
      stopDijkstra();
      stopBFS();
      
      // Reset running state
      dispatch({ type: 'SET_PATHFINDER_RUNNING', payload: false });
      
      createGrid();
    }
  }, [gridWidth, gridHeight, minWeight, maxWeight, createGrid, dispatch]);

  const resetGrid = () => {
    if (isRunning) return;
    
    stopDijkstra();
    stopBFS();
    
    dispatch({ type: 'CLEAR_WALLS' });
    dispatch({ type: 'CLEAR_PATH' });
    createGrid();
  };

  const clearPath = () => {
    if (isRunning) return;
    
    stopDijkstra();
    stopBFS();
    
    dispatch({ type: 'CLEAR_PATH' });
    
    // Reset grid visited states
    const newGrid = grid.map(row =>
      row.map(node => ({
        ...node,
        isVisited: false,
        distance: Infinity,
        previousNode: null
      }))
    );
    dispatch({ type: 'SET_PATHFINDER_GRID', payload: newGrid });
  };

  const findPath = () => {
    if (!activeAlgorithm || isRunning) return;
    
    clearPath();
    
    setTimeout(() => {
      dispatch({ type: 'SET_PATHFINDER_RUNNING', payload: true });
      
      // Create fresh grid for algorithm
      const algorithmGrid = grid.map(row =>
        row.map(node => ({
          ...node,
          isVisited: false,
          distance: Infinity,
          previousNode: null,
          isWall: walls.has(`${node.row}-${node.col}`)
        }))
      );
      
      // Speed function for visualization timing
      const getSpeed = () => Math.pow(2, 10 - 5) * 10; // Fixed speed for pathfinding
      
      if (activeAlgorithm === 'Dijkstra') {
        dijkstra(algorithmGrid, startNode, endNode, dispatch, getSpeed);
      } else if (activeAlgorithm === 'BFS') {
        bfs(algorithmGrid, startNode, endNode, dispatch, getSpeed);
      }
    }, 100);
  };

  const handleMouseDown = (row, col) => {
    if (isRunning) return;
    
    const nodeId = `${row}-${col}`;
    
    // Check if clicking on start or end node
    if (row === startNode.row && col === startNode.col) {
      dispatch({ type: 'SET_PLACING_START', payload: true });
    } else if (row === endNode.row && col === endNode.col) {
      dispatch({ type: 'SET_PLACING_END', payload: true });
    } else {
      // Toggle wall on normal nodes and start wall drawing mode
      if (walls.has(nodeId)) {
        dispatch({ type: 'REMOVE_WALL', payload: nodeId });
      } else {
        dispatch({ type: 'ADD_WALL', payload: nodeId });
      }
    }
    
    dispatch({ type: 'SET_MOUSE_PRESSED', payload: true });
  };

  const handleMouseEnter = (row, col) => {
    if (!isMousePressed || isRunning) return;
    
    const nodeId = `${row}-${col}`;
    
    if (isPlacingStart) {
      dispatch({ type: 'SET_START_NODE', payload: { row, col } });
    } else if (isPlacingEnd) {
      dispatch({ type: 'SET_END_NODE', payload: { row, col } });
    } else if (row !== startNode.row || col !== startNode.col) {
      // Continue drawing walls when dragging (avoid start and end nodes)
      if (!(row === endNode.row && col === endNode.col)) {
        if (!walls.has(nodeId)) {
          dispatch({ type: 'ADD_WALL', payload: nodeId });
        }
      }
    }
  };

  const handleMouseUp = () => {
    dispatch({ type: 'SET_MOUSE_PRESSED', payload: false });
    dispatch({ type: 'SET_PLACING_START', payload: false });
    dispatch({ type: 'SET_PLACING_END', payload: false });
  };

  const getNodeClassName = (row, col) => {
    const nodeId = `${row}-${col}`;
    let className = 'pathfinder-node';
    
    if (row === startNode.row && col === startNode.col) {
      className += ' start-node';
    } else if (row === endNode.row && col === endNode.col) {
      className += ' end-node';
    } else if (walls.has(nodeId)) {
      className += ' wall-node';
    } else if (shortestPath.some(node => node.row === row && node.col === col)) {
      className += ' shortest-path-node';
    } else if (visitedNodes.some(node => node.row === row && node.col === col)) {
      className += ' visited-node';
    }
    
    return className;
  };

  return (
    <div className="pathfinder-container" onMouseUp={handleMouseUp}>
      {/* Toolbar */}
      <div className="pathfinder-toolbar">
        <div className="toolbar-section">
          <button 
            className={`toolbar-btn ${!isRunning ? 'generate-btn' : 'disabled-btn'}`}
            onClick={!isRunning ? resetGrid : null}
            disabled={isRunning}
          >
            Generate New Grid
          </button>
        </div>
        
        <div className="toolbar-section">
          <button 
            className={`toolbar-btn ${!isRunning ? 'clear-btn' : 'disabled-btn'}`}
            onClick={!isRunning ? clearPath : null}
            disabled={isRunning}
          >
            Clear Path
          </button>
        </div>
        
        {/* Weight Range Controls for Dijkstra */}
        {activeAlgorithm === 'Dijkstra' && (
          <>
            <div className="toolbar-section">
              <label>Min Weight</label>
              <input
                type="number"
                min="1"
                max="50"
                value={minWeight}
                onChange={(e) => dispatch({ type: 'SET_WEIGHT_RANGE', payload: { min: parseInt(e.target.value), max: maxWeight } })}
                disabled={isRunning}
                style={{ width: '60px', padding: '5px', marginLeft: '5px' }}
              />
            </div>
            
            <div className="toolbar-section">
              <label>Max Weight</label>
              <input
                type="number"
                min="1"
                max="50"
                value={maxWeight}
                onChange={(e) => dispatch({ type: 'SET_WEIGHT_RANGE', payload: { min: minWeight, max: parseInt(e.target.value) } })}
                disabled={isRunning}
                style={{ width: '60px', padding: '5px', marginLeft: '5px' }}
              />
            </div>
          </>
        )}
        
        {activeAlgorithm && (
          <div className="toolbar-section">
            <button 
              className={`toolbar-btn ${!isRunning ? 'find-btn' : 'disabled-btn'}`}
              onClick={!isRunning ? findPath : null}
              disabled={isRunning}
            >
              Find Path! ({activeAlgorithm})
            </button>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="pathfinder-legend">
        <div className="legend-item">
          <div className="legend-node start-node"></div>
          <span>Start Node</span>
        </div>
        <div className="legend-item">
          <div className="legend-node end-node"></div>
          <span>End Node</span>
        </div>
        <div className="legend-item">
          <div className="legend-node wall-node"></div>
          <span>Wall Node</span>
        </div>
        <div className="legend-item">
          <div className="legend-node visited-node"></div>
          <span>Visited</span>
        </div>
        <div className="legend-item">
          <div className="legend-node shortest-path-node"></div>
          <span>Shortest Path</span>
        </div>
      </div>

      {/* Grid */}
      <div className="pathfinder-grid-container" ref={gridRef} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
        <div 
          className="pathfinder-grid"
          key={`${dimensions.width}-${dimensions.height}`}
          style={{
            gridTemplateColumns: `repeat(${gridWidth}, ${getCellSize()}px)`,
            gridTemplateRows: `repeat(${gridHeight}, ${getCellSize()}px)`,
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((node, colIndex) => {
              const cellSize = getCellSize();
              const fontSize = Math.max(Math.min(cellSize * 0.4, 12), 8); // Scale font with cell size
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={getNodeClassName(rowIndex, colIndex)}
                  onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                  onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
                  style={{
                    fontSize: `${fontSize}px`,
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {/* Show weight for Dijkstra algorithm */}
                  {activeAlgorithm === 'Dijkstra' && 
                   !node.isStart && 
                   !node.isEnd && 
                   !walls.has(`${rowIndex}-${colIndex}`) && 
                   node.weight ? node.weight : ''}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="pathfinder-instructions">
        <p>
          <strong>Instructions:</strong> 
          Click and drag to draw walls. 
          Drag the start (green) and end (red) nodes to reposition them.
        </p>
      </div>
    </div>
  );
}

export default PathFinder;