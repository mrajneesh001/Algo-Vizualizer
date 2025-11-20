// Global variable to track timeouts
let insertionSortTimeouts = [];

function insertionSort(stateArray, dispatch, getSpeed) {
  // Clear any existing timeouts
  insertionSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  insertionSortTimeouts = [];
  
  let array = stateArray.slice(0),
      toDispatch = [];
  
  // Mark first element as sorted
  toDispatch.push(['addSorted', 0]);
  
  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let keyIndex = i;
    let j = i - 1;
    
    // Show buffer with the element being inserted at original position
    toDispatch.push(['buffer', { index: keyIndex, value: key }]);
    
    // Shift elements to the right while they're greater than key
    while (j >= 0 && array[j] > key) {
      // Show comparison between current position and the position to the right
      toDispatch.push([j, j + 1]); // Yellow - comparing elements
      
      // Update buffer position BEFORE shifting (show where key will be compared next)
      keyIndex = j; // Track where the key is conceptually moving
      toDispatch.push(['buffer', { index: keyIndex, value: key }]);
      
      // Show swap happening (shifting element to the right)
      toDispatch.push([j, j + 1, true]); // Red - swapping
      array[j + 1] = array[j];
      toDispatch.push(array.slice(0)); // Update array - this shifts element right
      toDispatch.push([]); // Clear swappers
      
      j--;
    }
    
    // Show final comparison if we stopped before reaching the beginning
    if (j >= 0) {
      toDispatch.push([j, j + 1]); // Show final comparison that was false
    }
    
    // Insert key at correct position
    array[j + 1] = key;
    toDispatch.push(['buffer', { index: j + 1, value: key }]); // Show buffer at final position
    toDispatch.push(array.slice(0)); // Update array with key in place
    toDispatch.push(['buffer', null]); // Clear buffer
    
    // Clear comparison highlights
    toDispatch.push([]); // Clear comparison
    
    // Mark position as sorted
    toDispatch.push(['addSorted', i]);
  }
  
  handleDispatch(toDispatch, dispatch, array, getSpeed);
  return array;
}

function handleDispatch(toDispatch, dispatch, array, getSpeed) {
  if (!toDispatch.length) {
    dispatch({ type: 'SET_CURRENT_INSERTION_TWO', payload: [] });
    dispatch({ type: 'SET_CURRENT_ELEMENT', payload: null });
    dispatch({ type: 'SET_INSERTION_BUFFER', payload: null });
    const timeoutId = setTimeout(() => {
      // Check if still running insertion sort before completing
      if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Insertion Sort') {
        dispatch({ type: 'SET_CURRENT_INSERTION_TWO', payload: [] });
        dispatch({ type: 'SET_CURRENT_SORTED', payload: array.map((num, index) => index) });
        dispatch({ type: 'SET_CURRENT_ELEMENT', payload: null });
        dispatch({ type: 'SET_INSERTION_BUFFER', payload: null });
        dispatch({ type: 'SET_RUNNING', payload: false });
      }
    }, 900);
    insertionSortTimeouts.push(timeoutId);
    return;
  }
  
  // Check if visualization should continue
  if (window.store && (!window.store.getState().controls.isRunning || window.store.getState().controls.activeAlgorithm !== 'Insertion Sort')) {
    return; // Stop if not running or algorithm changed
  }
  
  let dispatchFunction, payload = toDispatch.shift();
  
  if (payload.length > 3) {
    dispatchFunction = 'SET_ARRAY';
  } else if (payload.length === 3 || payload.length === 0) {
    dispatchFunction = 'SET_CURRENT_SWAPPERS';
  } else if (payload.length === 2 && typeof payload[0] === "boolean") {
    dispatchFunction = 'SET_CURRENT_SORTED';
  } else if (payload.length === 2 && payload[0] === 'addSorted') {
    dispatchFunction = 'ADD_TO_SORTED';
    payload = payload[1];
  } else if (payload.length === 2 && payload[0] === 'element') {
    dispatchFunction = 'SET_CURRENT_ELEMENT';
    payload = payload[1];
  } else if (payload.length === 2 && payload[0] === 'buffer') {
    dispatchFunction = 'SET_INSERTION_BUFFER';
    payload = payload[1];
  } else {
    dispatchFunction = 'SET_CURRENT_INSERTION_TWO';
  }
  
  dispatch({ type: dispatchFunction, payload });
  const timeoutId = setTimeout(() => {
    // Check if visualization should continue before next step
    if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Insertion Sort') {
      handleDispatch(toDispatch, dispatch, array, getSpeed);
    }
  }, getSpeed());
  insertionSortTimeouts.push(timeoutId);
}

// Export cleanup function
export const stopInsertionSort = () => {
  insertionSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  insertionSortTimeouts = [];
};

export default insertionSort;