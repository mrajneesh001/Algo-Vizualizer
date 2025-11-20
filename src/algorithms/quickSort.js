// Quick Sort Algorithm
// Global variable to track timeouts
let quickSortTimeouts = [];

function quickSort(stateArray, dispatch, getSpeed) {
  // Clear any existing timeouts
  quickSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  quickSortTimeouts = [];
  
  let array = stateArray.slice(0),
      toDispatch = [];
  quickSortHelper(array, 0, array.length - 1, toDispatch);
  handleDispatch(toDispatch, dispatch, array, getSpeed);
  return array;
}

function quickSortHelper(array, start, end, toDispatch) {
  if (start >= end) {
    toDispatch.push([true, start]);
    return;
  }
  
  let pivot = start,
      left = start + 1,
      right = end;
  
  toDispatch.push(pivot);
  toDispatch.push([left, right]);
  
  while (right >= left) {
    if (array[right] < array[pivot] && array[left] > array[pivot]) {
      toDispatch.push([left, right, true]);
      let temp = array[right];
      array[right] = array[left];
      array[left] = temp;
      toDispatch.push(array.slice(0));
      toDispatch.push([]);
    }
    if (array[right] >= array[pivot]) {
      right--;
    }
    if (array[left] <= array[pivot]) {
      left++;
    }
    if (right >= left) toDispatch.push([left, right]);
  }
  
  toDispatch.push([pivot, right]);
  if (pivot !== right) {
    let temp = array[right];
    array[right] = array[pivot];
    array[pivot] = temp;
    toDispatch.push([pivot, right, true]);
    toDispatch.push(array.slice(0));
    toDispatch.push([]);
    toDispatch.push(['addSorted', right]);
  }
  
  quickSortHelper(array, start, right - 1, toDispatch);
  quickSortHelper(array, right + 1, end, toDispatch);
}

function handleDispatch(toDispatch, dispatch, array, getSpeed) {
  if (!toDispatch.length) {
    dispatch({ type: 'SET_PIVOT', payload: null });
    dispatch({ type: 'SET_CURRENT_QUICK_TWO', payload: array.map((num, index) => index) });
    const timeoutId = setTimeout(() => {
      // Check if still running quick sort before completing
      if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Quick Sort') {
        dispatch({ type: 'SET_CURRENT_QUICK_TWO', payload: [] });
        dispatch({ type: 'SET_RUNNING', payload: false });
      }
    }, 900);
    quickSortTimeouts.push(timeoutId);
    return;
  }
  
  // Check if visualization should continue
  if (window.store && (!window.store.getState().controls.isRunning || window.store.getState().controls.activeAlgorithm !== 'Quick Sort')) {
    return; // Stop if not running or algorithm changed
  }
  
  let payload = toDispatch.shift();
  let dispatchFunction, nextPayload;
  
  if (!(payload instanceof Array)) {
    dispatchFunction = 'SET_PIVOT';
    nextPayload = toDispatch.shift();
    dispatch({ type: dispatchFunction, payload });
    dispatch({ type: 'SET_CURRENT_QUICK_TWO', payload: nextPayload });
  } else if (payload.length > 3) {
    dispatchFunction = 'SET_ARRAY';
    dispatch({ type: dispatchFunction, payload });
  } else if (payload.length === 3 || payload.length === 0) {
    dispatchFunction = 'SET_CURRENT_SWAPPERS';
    dispatch({ type: dispatchFunction, payload });
  } else if (payload.length === 2 && typeof payload[0] === "boolean") {
    dispatchFunction = 'SET_CURRENT_SORTED';
    dispatch({ type: dispatchFunction, payload });
  } else if (payload.length === 2 && payload[0] === 'addSorted') {
    dispatchFunction = 'ADD_TO_SORTED';
    dispatch({ type: dispatchFunction, payload: payload[1] });
  } else {
    dispatchFunction = 'SET_CURRENT_QUICK_TWO';
    dispatch({ type: dispatchFunction, payload });
  }
  
  const timeoutId = setTimeout(() => {
    // Check if visualization should continue before next step
    if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Quick Sort') {
      handleDispatch(toDispatch, dispatch, array, getSpeed);
    }
  }, getSpeed());
  quickSortTimeouts.push(timeoutId);
}

// Export cleanup function
export const stopQuickSort = () => {
  quickSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  quickSortTimeouts = [];
};

export default quickSort;