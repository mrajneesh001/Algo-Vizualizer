import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import bubbleSort, { stopBubbleSort } from '../algorithms/bubbleSort';
import quickSort, { stopQuickSort } from '../algorithms/quickSort';
import mergeSort, { stopMergeSort } from '../algorithms/mergeSort';
import selectionSort, { stopSelectionSort } from '../algorithms/selectionSort';
import insertionSort, { stopInsertionSort } from '../algorithms/insertionSort';
import './SortingAlgorithm.css';

function SortingAlgorithm() {
  const dispatch = useDispatch();
  const { 
    arraySize, 
    sortingSpeed, 
    activeAlgorithm, 
    isRunning, 
    array, 
    currentSwappers, 
    currentSorted,
    currentBubbleTwo,
    currentQuickTwo,
    pivot,
    currentMergeX,
    currentSelectionTwo,
    currentInsertionTwo,
    currentMinimum,
    currentElement,
    insertionBuffer
  } = useSelector((state) => state.controls);
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    // Stop all running algorithms when algorithm changes
    stopBubbleSort();
    stopQuickSort();
    stopMergeSort();
    stopSelectionSort();
    stopInsertionSort();
    
    // Generate array when component mounts or when algorithm changes
    generateNewArray();
    
    // Add resize listener
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup function for when component unmounts
    return () => {
      window.removeEventListener('resize', handleResize);
      // Stop all algorithms when leaving the page
      stopBubbleSort();
      stopQuickSort();
      stopMergeSort();
      stopSelectionSort();
      stopInsertionSort();
    };
  }, [activeAlgorithm]); // Add activeAlgorithm as dependency

  // Generate new array when arraySize changes
  useEffect(() => {
    // Stop all running algorithms when array size changes
    stopBubbleSort();
    stopQuickSort();
    stopMergeSort();
    stopSelectionSort();
    stopInsertionSort();
    
    generateNewArray();
  }, [arraySize]);

  const generateNewArray = () => {
    const newArray = [];
    const maxHeight = windowDimensions.height - 300;
    for (let i = 0; i < arraySize; i++) {
      newArray.push(Math.floor(Math.random() * (maxHeight - 50)) + 50);
    }
    dispatch({ type: 'SET_ARRAY', payload: newArray });
    dispatch({ type: 'SET_CURRENT_SWAPPERS', payload: [] });
    dispatch({ type: 'SET_CURRENT_SORTED', payload: [] });
    dispatch({ type: 'SET_CURRENT_BUBBLE_TWO', payload: [] });
    dispatch({ type: 'SET_CURRENT_QUICK_TWO', payload: [] });
    dispatch({ type: 'SET_CURRENT_MERGE_X', payload: [] });
    dispatch({ type: 'SET_CURRENT_SELECTION_TWO', payload: [] });
    dispatch({ type: 'SET_CURRENT_INSERTION_TWO', payload: [] });
    dispatch({ type: 'SET_PIVOT', payload: null });
    dispatch({ type: 'SET_CURRENT_MINIMUM', payload: null });
    dispatch({ type: 'SET_CURRENT_ELEMENT', payload: null });
    dispatch({ type: 'SET_INSERTION_BUFFER', payload: null });
    dispatch({ type: 'SET_RUNNING', payload: false }); // Stop any running visualization
    console.log('Generated new array with size:', arraySize);
  };

  const sortArray = () => {
    if (activeAlgorithm && !isRunning) {
      console.log('Sorting array using:', activeAlgorithm);
      dispatch({ type: 'SET_RUNNING', payload: true });
      
      // Clear previous states
      dispatch({ type: 'SET_CURRENT_SWAPPERS', payload: [] });
      dispatch({ type: 'SET_CURRENT_SORTED', payload: [] });
      dispatch({ type: 'SET_CURRENT_BUBBLE_TWO', payload: [] });
      dispatch({ type: 'SET_CURRENT_QUICK_TWO', payload: [] });
      dispatch({ type: 'SET_CURRENT_MERGE_X', payload: [] });
      dispatch({ type: 'SET_CURRENT_SELECTION_TWO', payload: [] });
      dispatch({ type: 'SET_CURRENT_INSERTION_TWO', payload: [] });
      dispatch({ type: 'SET_PIVOT', payload: null });
      dispatch({ type: 'SET_CURRENT_MINIMUM', payload: null });
      dispatch({ type: 'SET_CURRENT_ELEMENT', payload: null });
      dispatch({ type: 'SET_INSERTION_BUFFER', payload: null });
      
      // Call appropriate algorithm with dynamic speed function
      const getSpeed = () => {
        const currentSpeed = window.store ? window.store.getState().controls.sortingSpeed : sortingSpeed;
        // Exponential speed scaling: slow speeds much slower, fast speeds much faster
        const baseSpeed = Math.pow(2, 11 - currentSpeed); // 2^10 = 1024ms for speed 1, 2^1 = 2ms for speed 10
        return Math.max(baseSpeed, 1); // Minimum 1ms
      };
      
      switch(activeAlgorithm) {
        case 'Bubble Sort':
          bubbleSort(array, dispatch, getSpeed);
          break;
        case 'Quick Sort':
          quickSort(array, dispatch, getSpeed);
          break;
        case 'Merge Sort':
          mergeSort(array, dispatch, getSpeed);
          break;
        case 'Selection Sort':
          selectionSort(array, dispatch, getSpeed);
          break;
        case 'Insertion Sort':
          insertionSort(array, dispatch, getSpeed);
          break;
        default:
          console.error('Unknown algorithm:', activeAlgorithm);
          dispatch({ type: 'SET_RUNNING', payload: false });
      }
    } else if (isRunning) {
      alert('Visualization is already running! Please wait or change algorithm to stop.');
    } else {
      alert('Please select a sorting algorithm first!');
    }
  };

  const handleArraySizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    
    // Stop all running algorithms immediately
    stopBubbleSort();
    stopQuickSort();
    stopMergeSort();
    stopSelectionSort();
    stopInsertionSort();
    
    dispatch({ type: 'SET_ARRAY_SIZE', payload: newSize });
    // The useEffect watching arraySize will handle generating the new array
  };

  // Calculate bar dimensions based on array size and container width
  const getBarWidth = () => {
    const containerWidth = windowDimensions.width - 240 - 80; // Use state instead of window.innerWidth
    const barWidth = Math.floor(containerWidth / (array.length * 1.2));
    return Math.max(barWidth, 2); // Minimum 2px width
  };

  const getBarMargin = () => {
    const containerWidth = windowDimensions.width - 240 - 80;
    const totalBarsWidth = array.length * getBarWidth();
    const availableMarginSpace = containerWidth - totalBarsWidth;
    const marginPerBar = availableMarginSpace / (array.length * 2); // Left and right margin
    return Math.max(marginPerBar, 0.5); // Minimum 0.5px margin
  };

  return (
    <div className="sorting-visualizer">
      {/* Toolbar at the top */}
      <div className="toolbar">
        <div className="toolbar-section">
          <button 
            className={`toolbar-btn ${!isRunning ? 'generate-btn' : 'disabled-btn'}`}
            onClick={!isRunning ? generateNewArray : null}
            disabled={isRunning}
          >
            Generate New Array
          </button>
        </div>
        
        <div className="toolbar-section">
          <label>Array Size</label>
          <input
            type="range"
            min="10"
            max="200"
            value={arraySize}
            onChange={handleArraySizeChange}
            disabled={isRunning}
            className="size-slider"
          />
        </div>
        
        <div className="toolbar-section">
          <label>Speed</label>
          <input
            type="range"
            min="1"
            max="10"
            value={sortingSpeed}
            onChange={(e) => dispatch({ type: 'SET_SORTING_SPEED', payload: parseInt(e.target.value) })}
            className="speed-slider"
          />
        </div>
        
        {activeAlgorithm && (
          <div className="toolbar-section">
            <button 
              className={`toolbar-btn ${!isRunning ? 'sort-btn' : 'disabled-btn'}`}
              onClick={!isRunning ? sortArray : null}
              disabled={isRunning}
            >
              Sort! ({activeAlgorithm})
            </button>
          </div>
        )}
      </div>
      
      {/* Visualization area */}
      <div className="visualization-area">
        {/* Color Legend - Algorithm Specific */}
        {activeAlgorithm && (
          <div className="color-legend">
            <h4>Color Legend for {activeAlgorithm}:</h4>
            <div className="legend-items">
              {/* Common colors for all algorithms */}
              <div className="legend-item">
                <div className="color-box" style={{backgroundColor: "rgba(66, 134, 244, 0.8)"}}></div>
                <span>Unsorted</span>
              </div>
              
              {/* Algorithm-specific colors */}
              {(activeAlgorithm === 'Bubble Sort' || activeAlgorithm === 'Selection Sort' || activeAlgorithm === 'Insertion Sort' || activeAlgorithm === 'Merge Sort') && (
                <div className="legend-item">
                  <div className="color-box" style={{backgroundColor: "rgba(255, 215, 0, 0.8)"}}></div>
                  <span>Comparing</span>
                </div>
              )}
              
              {activeAlgorithm === 'Quick Sort' && (
                <>
                  <div className="legend-item">
                    <div className="color-box" style={{backgroundColor: "rgba(255, 215, 0, 0.8)"}}></div>
                    <span>Comparing</span>
                  </div>
                  <div className="legend-item">
                    <div className="color-box" style={{backgroundColor: "rgba(255, 140, 0, 0.8)"}}></div>
                    <span>Pivot</span>
                  </div>
                </>
              )}
              
              {activeAlgorithm === 'Selection Sort' && (
                <>
                  <div className="legend-item">
                    <div className="color-box" style={{backgroundColor: "rgba(138, 43, 226, 0.8)"}}></div>
                    <span>Current Position</span>
                  </div>
                  <div className="legend-item">
                    <div className="color-box" style={{backgroundColor: "rgba(255, 20, 147, 0.8)"}}></div>
                    <span>Current Min</span>
                  </div>
                </>
              )}
              
              {activeAlgorithm === 'Insertion Sort' && (
                <>
                  <div className="legend-item">
                    <div className="color-box" style={{backgroundColor: "rgba(138, 43, 226, 0.6)", border: "3px dashed rgba(138, 43, 226, 1)"}}></div>
                    <span>Element Being Inserted</span>
                  </div>
                </>
              )}
              
              {/* Common colors for swapping and sorted */}
              <div className="legend-item">
                <div className="color-box" style={{backgroundColor: "rgba(139, 0, 0, 0.9)"}}></div>
                <span>Swapping</span>
              </div>
              <div className="legend-item">
                <div className="color-box" style={{backgroundColor: "rgba(34, 139, 34, 0.9)"}}></div>
                <span>Sorted</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="array-container">
          {array.length > 0 ? (
            array.map((value, index) => {
              // Check if this position has the insertion buffer
              const isBufferPosition = insertionBuffer && insertionBuffer.index === index;
              const displayValue = isBufferPosition ? insertionBuffer.value : value;
              
              let backgroundColor = "rgba(66, 134, 244, 0.8)"; // Default blue for unsorted
              let borderStyle = "solid";
              let borderWidth = "1px";
              let borderColor = "transparent";
              
              // PERMANENT GREEN: Once sorted, always stay green (highest priority)
              if (currentSorted.includes(index)) {
                backgroundColor = "rgba(34, 139, 34, 0.9)"; // Dark green for permanently sorted
              } 
              // INSERTION BUFFER: Second highest priority - shows the element being inserted
              else if (isBufferPosition) {
                backgroundColor = "rgba(138, 43, 226, 0.6)"; // Semi-transparent purple
                borderStyle = "dashed";
                borderWidth = "3px";
                borderColor = "rgba(138, 43, 226, 1)"; // Solid purple border
              }
              // Other colors for active comparisons/swaps
              else {
                if (currentBubbleTwo.includes(index) || currentQuickTwo.includes(index) || currentMergeX.includes(index) || currentSelectionTwo.includes(index) || currentInsertionTwo.includes(index)) {
                  backgroundColor = "rgba(255, 215, 0, 0.8)"; // Gold for comparison
                }
                if (pivot === index) {
                  backgroundColor = "rgba(255, 140, 0, 0.8)"; // Orange for pivot
                }
                if (currentMinimum === index) {
                  backgroundColor = "rgba(255, 20, 147, 0.8)"; // Deep pink for current minimum
                }
                if (currentElement === index) {
                  backgroundColor = "rgba(138, 43, 226, 0.8)"; // Blue violet for current element being processed
                }
                if (currentSwappers.includes(index)) {
                  backgroundColor = "rgba(139, 0, 0, 0.9)"; // Dark red for swapping
                }
              }
              
              const barWidth = getBarWidth();
              const barMargin = getBarMargin();
              
              return (
                <div
                  key={index}
                  className="array-bar"
                  style={{
                    height: `${displayValue}px`,
                    width: `${barWidth}px`,
                    marginLeft: `${barMargin}px`,
                    marginRight: `${barMargin}px`,
                    backgroundColor: backgroundColor,
                    borderStyle: borderStyle,
                    borderWidth: borderWidth,
                    borderColor: borderColor,
                  }}
                >
                  {barWidth > 20 && <span className="bar-value">{displayValue}</span>}
                </div>
              );
            })
          ) : (
            !activeAlgorithm ? (
              <p>Please select a sorting algorithm from the sidebar to begin</p>
            ) : (
              <p>Generating array...</p>
            )
          )}
          
          {activeAlgorithm && (
            <div className="algorithm-status">
              <p><strong>{activeAlgorithm}</strong> | Size: {arraySize} | Speed: {sortingSpeed}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SortingAlgorithm;