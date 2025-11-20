// Global variable to track timeouts
let selectionSortTimeouts = [];

function selectionSort(stateArray, dispatch, getSpeed) {
  // Clear any existing timeouts
  selectionSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  selectionSortTimeouts = [];
  
  let array = stateArray.slice(0),
      toDispatch = [];
  
  for (let i = 0; i < array.length - 1; i++) {
    let minIndex = i;
    
    // Show current element being processed (where we want to place minimum)
    toDispatch.push(['element', i]);
    
    // Show current minimum candidate
    toDispatch.push(['min', minIndex]);
    
    for (let j = i + 1; j < array.length; j++) {
      // Show comparison between current min and j
      toDispatch.push([minIndex, j]);
      
      if (array[j] < array[minIndex]) {
        minIndex = j;
        // Show new minimum found
        toDispatch.push(['min', minIndex]);
      }
    }
    
    // If we found a smaller element, swap it
    if (minIndex !== i) {
      // Show both elements involved in swap (start position and minimum)
      toDispatch.push([i, minIndex, true]); // Mark swap
      let temp = array[i];
      array[i] = array[minIndex];
      array[minIndex] = temp;
      toDispatch.push(array.slice(0)); // New array state
      toDispatch.push([]); // Clear swappers
    }
    
    // Clear highlights and mark position as permanently sorted
    toDispatch.push(['element', null]);
    toDispatch.push(['min', null]);
    toDispatch.push(['addSorted', i]); // Add to permanent sorted list
  }
  
  // Mark final element as sorted
  toDispatch.push(['addSorted', array.length - 1]);
  
  handleDispatch(toDispatch, dispatch, array, getSpeed);
  return array;
}

function handleDispatch(toDispatch, dispatch, array, getSpeed) {
  if (!toDispatch.length) {
    dispatch({ type: 'SET_CURRENT_SELECTION_TWO', payload: [] });
    dispatch({ type: 'SET_CURRENT_MINIMUM', payload: null });
    dispatch({ type: 'SET_CURRENT_ELEMENT', payload: null });
    const timeoutId = setTimeout(() => {
      // Check if still running selection sort before completing
      if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Selection Sort') {
        dispatch({ type: 'SET_CURRENT_SELECTION_TWO', payload: [] });
        dispatch({ type: 'SET_CURRENT_SORTED', payload: array.map((num, index) => index) });
        dispatch({ type: 'SET_CURRENT_MINIMUM', payload: null });
        dispatch({ type: 'SET_CURRENT_ELEMENT', payload: null });
        dispatch({ type: 'SET_RUNNING', payload: false });
      }
    }, 900);
    selectionSortTimeouts.push(timeoutId);
    return;
  }
  
  // Check if visualization should continue
  if (window.store && (!window.store.getState().controls.isRunning || window.store.getState().controls.activeAlgorithm !== 'Selection Sort')) {
    return; // Stop if not running or algorithm changed
  }
  
  let dispatchFunction, payload = toDispatch.shift();
  
  if (payload.length > 3) {
    dispatchFunction = 'SET_ARRAY';
  } else if (payload.length === 3 || payload.length === 0) {
    dispatchFunction = 'SET_CURRENT_SWAPPERS';
  } else if (payload.length === 2 && typeof payload[0] === "boolean") {
    dispatchFunction = 'SET_CURRENT_SORTED';
    payload = [payload[1]]; // Add to sorted array
  } else if (payload.length === 2 && payload[0] === 'addSorted') {
    dispatchFunction = 'ADD_TO_SORTED';
    payload = payload[1]; // Extract just the index
  } else if (payload.length === 2 && payload[0] === 'min') {
    dispatchFunction = 'SET_CURRENT_MINIMUM';
    payload = payload[1]; // Extract just the index
  } else if (payload.length === 2 && payload[0] === 'element') {
    dispatchFunction = 'SET_CURRENT_ELEMENT';
    payload = payload[1]; // Extract just the index
  } else {
    dispatchFunction = 'SET_CURRENT_SELECTION_TWO';
  }
  
  dispatch({ type: dispatchFunction, payload });
  const timeoutId = setTimeout(() => {
    // Check if visualization should continue before next step
    if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Selection Sort') {
      handleDispatch(toDispatch, dispatch, array, getSpeed);
    }
  }, getSpeed());
  selectionSortTimeouts.push(timeoutId);
}

// Export cleanup function
export const stopSelectionSort = () => {
  selectionSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  selectionSortTimeouts = [];
};

export default selectionSort;