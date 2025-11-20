const initialState = {
  activeAlgorithm: null,
  arraySize: 50,
  sortingSpeed: 7,
  isRunning: false,
  array: [],
  currentSwappers: [],
  currentSorted: [],
  currentBubbleTwo: [],
  currentQuickTwo: [],
  pivot: null,
  currentMergeX: [],
  currentSelectionTwo: [],
  currentInsertionTwo: [],
  currentMinimum: null,
  currentElement: null,
  insertionBuffer: null, // { index, value } for showing placeholder
};

const controlsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_ACTIVE_ALGORITHM':
      return {
        ...state,
        activeAlgorithm: action.payload,
        isRunning: false,
        currentSwappers: [],
        currentSorted: [],
        currentBubbleTwo: [],
        currentQuickTwo: [],
        pivot: null,
        currentMergeX: [],
        currentSelectionTwo: [],
        currentInsertionTwo: [],
        currentMinimum: null,
        currentElement: null,
        insertionBuffer: null,
        array: [], // Clear array to trigger new generation
      };
    case 'SET_ARRAY_SIZE':
      return {
        ...state,
        arraySize: action.payload,
      };
    case 'SET_SORTING_SPEED':
      return {
        ...state,
        sortingSpeed: action.payload,
      };
    case 'SET_RUNNING':
      return {
        ...state,
        isRunning: action.payload,
      };
    case 'SET_ARRAY':
      return {
        ...state,
        array: action.payload,
      };
    case 'SET_CURRENT_SWAPPERS':
      return {
        ...state,
        currentSwappers: action.payload,
      };
    case 'SET_CURRENT_SORTED':
      return {
        ...state,
        currentSorted: action.payload,
      };
    case 'ADD_TO_SORTED':
      return {
        ...state,
        currentSorted: [...state.currentSorted, action.payload],
      };
    case 'SET_CURRENT_BUBBLE_TWO':
      return {
        ...state,
        currentBubbleTwo: action.payload,
      };
    case 'SET_CURRENT_QUICK_TWO':
      return {
        ...state,
        currentQuickTwo: action.payload,
      };
    case 'SET_PIVOT':
      return {
        ...state,
        pivot: action.payload,
      };
    case 'SET_CURRENT_MERGE_X':
      return {
        ...state,
        currentMergeX: action.payload,
      };
      
    case 'SET_CURRENT_SELECTION_TWO':
      return {
        ...state,
        currentSelectionTwo: action.payload,
      };
      
    case 'SET_CURRENT_INSERTION_TWO':
      return {
        ...state,
        currentInsertionTwo: action.payload,
      };
      
    case 'SET_CURRENT_MINIMUM':
      return {
        ...state,
        currentMinimum: action.payload,
      };
      
    case 'SET_CURRENT_ELEMENT':
      return {
        ...state,
        currentElement: action.payload,
      };
      
    case 'SET_INSERTION_BUFFER':
      return {
        ...state,
        insertionBuffer: action.payload,
      };
      
    default:
      return state;
  }
};

export default controlsReducer;