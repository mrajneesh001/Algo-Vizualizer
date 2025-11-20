// Merge Sort Algorithm
// Global variable to track timeouts
let mergeSortTimeouts = [];

function mergeSort(stateArray, dispatch, getSpeed) {
  // Clear any existing timeouts
  mergeSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  mergeSortTimeouts = [];
  
  let array = stateArray.slice(0),
      toDispatch = [];
  let finalArray = mergeSortHelper(array.map((num, idx) => [num, idx]), toDispatch, 0, array.length - 1, {array: array.slice(0)});
  handleDispatch(toDispatch, dispatch, finalArray, getSpeed);
}

function mergeSortHelper(array, toDispatch, start, end, obj) {
  if (array.length === 1) {
    return array;
  }
  
  let half = Math.floor(array.length / 2),
      first = array.slice(0, half),
      second = array.slice(half),
      indexHalf = Math.floor((end + 1 + start) / 2),
      actualFirst = mergeSortHelper(first, toDispatch, start, indexHalf - 1, obj),
      actualSecond = mergeSortHelper(second, toDispatch, indexHalf, end, obj),
      isFinalMerge = false;
      
  if (actualFirst.length + actualSecond.length === obj.array.length) isFinalMerge = true;
  return actualSort(actualFirst, actualSecond, toDispatch, obj, start, end, isFinalMerge);
}

function actualSort(first, second, toDispatch, obj, start, end, isFinalMerge) {
  let sortedArray = [];
  let indexToPush = start;
  
  while (first.length && second.length) {
    toDispatch.push([first[0][1], second[0][1]]);
    if (first[0][0] <= second[0][0]) {
      indexToPush++;
      sortedArray.push(first.shift());
    } else {
      toDispatch.push([first[0][1], second[0][1], true]);
      second[0][1] = indexToPush++;
      sortedArray.push(second.shift());
      first.forEach(subArr => subArr[1]++);
      
      if (start === 0) {
        obj.array = sortedArray.map(subArr => subArr[0]).concat(first.map(subArr => subArr[0])).concat(second.map(subArr => subArr[0])).concat(obj.array.slice(end + 1));
      } else {
        obj.array = obj.array.slice(0, start).concat(sortedArray.map(subArr => subArr[0])).concat(first.map(subArr => subArr[0])).concat(second.map(subArr => subArr[0])).concat(obj.array.slice(end + 1));
      }
      
      toDispatch.push(obj.array.concat([indexToPush - 1, indexToPush]));
      toDispatch.push([]);
    }
    if (isFinalMerge) toDispatch.push(['addSorted', indexToPush - 1]);
  }
  
  return sortedArray.concat(first).concat(second);
}

function handleDispatch(toDispatch, dispatch, array, getSpeed) {
  if (!toDispatch.length) {
    dispatch({ type: 'SET_CURRENT_MERGE_X', payload: [] });
    const timeoutId = setTimeout(() => {
      // Check if still running merge sort before completing
      if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Merge Sort') {
        dispatch({ type: 'SET_CURRENT_MERGE_X', payload: [] });
        dispatch({ type: 'SET_CURRENT_SORTED', payload: array.map((num, index) => index) });
        dispatch({ type: 'SET_RUNNING', payload: false });
      }
    }, 900);
    mergeSortTimeouts.push(timeoutId);
    return;
  }
  
  // Check if visualization should continue
  if (window.store && (!window.store.getState().controls.isRunning || window.store.getState().controls.activeAlgorithm !== 'Merge Sort')) {
    return; // Stop if not running or algorithm changed
  }
  
  let payload = toDispatch.shift();
  
  if (payload.length > 3) {
    let currentToDispatch = payload;
    dispatch({ type: 'SET_ARRAY', payload: currentToDispatch.slice(0, currentToDispatch.length - 2) });
    dispatch({ type: 'SET_CURRENT_SWAPPERS', payload: [] });
    dispatch({ type: 'SET_CURRENT_MERGE_X', payload: [] });
    dispatch({ type: 'SET_CURRENT_SWAPPERS', payload: [currentToDispatch[currentToDispatch.length - 2], currentToDispatch[currentToDispatch.length - 1]] });
    dispatch({ type: 'SET_CURRENT_MERGE_X', payload: [currentToDispatch[currentToDispatch.length - 2], currentToDispatch[currentToDispatch.length - 1]] });
  } else if (payload.length === 3 && typeof payload[2] === "boolean" || payload.length === 0) {
    dispatch({ type: 'SET_CURRENT_SWAPPERS', payload });
  } else if (payload.length === 2 && typeof payload[0] === "boolean") {
    dispatch({ type: 'SET_CURRENT_SORTED', payload });
  } else if (payload.length === 2 && payload[0] === 'addSorted') {
    dispatch({ type: 'ADD_TO_SORTED', payload: payload[1] });
  } else {
    dispatch({ type: 'SET_CURRENT_MERGE_X', payload });
  }
  
  const timeoutId = setTimeout(() => {
    // Check if visualization should continue before next step
    if (window.store && window.store.getState().controls.isRunning && window.store.getState().controls.activeAlgorithm === 'Merge Sort') {
      handleDispatch(toDispatch, dispatch, array, getSpeed);
    }
  }, getSpeed());
  mergeSortTimeouts.push(timeoutId);
}

// Export cleanup function
export const stopMergeSort = () => {
  mergeSortTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  mergeSortTimeouts = [];
};

export default mergeSort;