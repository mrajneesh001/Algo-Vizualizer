// Bubble Sort Algorithm
// Global variable to track timeouts
let bubbleSortTimeouts = [];

function bubbleSort(stateArray, dispatch, getSpeed) {
  // Clear any existing timeouts
  bubbleSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  bubbleSortTimeouts = [];
  
  let array = stateArray.slice(0),
      toDispatch = [],
      sorted = false,
      round = 0;
  
  while (!sorted) {
    sorted = true;
    for (let i = 0; i < array.length - 1 - round; i++) {
      toDispatch.push([i, i + 1]);
      if (array[i] > array[i + 1]) {
        toDispatch.push([i, i + 1, true]);
        let temp = array[i];
        array[i] = array[i + 1];
        array[i + 1] = temp;
        sorted = false;
        toDispatch.push(array.slice(0));
        toDispatch.push([]);
      }
    }
    toDispatch.push(['addSorted', array.length - 1 - round]);
    round++;
  }
  handleDispatch(toDispatch, dispatch, array, getSpeed);
  return array;
}

function handleDispatch(toDispatch, dispatch, array, getSpeed) {
  if (!toDispatch.length) {
    dispatch({ type: 'SET_CURRENT_BUBBLE_TWO', payload: array.map((num, index) => index) });
    const timeoutId = setTimeout(() => {
      // Check if still running bubble sort before completing
      if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Bubble Sort') {
        dispatch({ type: 'SET_CURRENT_BUBBLE_TWO', payload: [] });
        dispatch({ type: 'SET_CURRENT_SORTED', payload: array.map((num, index) => index) });
        dispatch({ type: 'SET_RUNNING', payload: false });
      }
    }, 900);
    bubbleSortTimeouts.push(timeoutId);
    return;
  }
  
  // Check if visualization should continue
  if (window.store && (!window.store.getState().controls.isRunning || window.store.getState().controls.activeAlgorithm !== 'Bubble Sort')) {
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
  } else {
    dispatchFunction = 'SET_CURRENT_BUBBLE_TWO';
  }
  
  dispatch({ type: dispatchFunction, payload });
  const timeoutId = setTimeout(() => {
    // Check if visualization should continue before next step
    if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Bubble Sort') {
      handleDispatch(toDispatch, dispatch, array, getSpeed);
    }
  }, getSpeed());
  bubbleSortTimeouts.push(timeoutId);
}

// Export cleanup function
export const stopBubbleSort = () => {
  bubbleSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  bubbleSortTimeouts = [];
};

export default bubbleSort;