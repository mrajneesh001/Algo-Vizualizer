const initialState = {
  grid: [],
  gridHeight: 20,
  gridWidth: 50,
  startNode: { row: 10, col: 15 },
  endNode: { row: 10, col: 35 },
  activeAlgorithm: null,
  isRunning: false,
  visitedNodes: [],
  shortestPath: [],
  walls: new Set(),
  weightedNodes: new Set(),
  isMousePressed: false,
  isPlacingStart: false,
  isPlacingEnd: false,
  isPlacingWeights: false,
  minWeight: 1,
  maxWeight: 10
};

function pathfinderReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_GRID_DIMENSIONS':
      return {
        ...state,
        gridWidth: action.payload.width,
        gridHeight: action.payload.height,
        startNode: { 
          row: Math.floor(action.payload.height / 2), 
          col: Math.floor(action.payload.width / 4) 
        },
        endNode: { 
          row: Math.floor(action.payload.height / 2), 
          col: Math.floor((action.payload.width * 3) / 4) 
        }
      };
    case 'SET_PATHFINDER_ALGORITHM':
      return {
        ...state,
        activeAlgorithm: action.payload
      };
    case 'SET_PATHFINDER_RUNNING':
      return {
        ...state,
        isRunning: action.payload
      };
    case 'SET_PATHFINDER_GRID':
      return {
        ...state,
        grid: action.payload
      };
    case 'SET_START_NODE':
      return {
        ...state,
        startNode: action.payload
      };
    case 'SET_END_NODE':
      return {
        ...state,
        endNode: action.payload
      };
    case 'SET_VISITED_NODES':
      return {
        ...state,
        visitedNodes: action.payload
      };
    case 'SET_SHORTEST_PATH':
      return {
        ...state,
        shortestPath: action.payload
      };
    case 'ADD_WALL':
      return {
        ...state,
        walls: new Set([...state.walls, action.payload])
      };
    case 'REMOVE_WALL':
      const newWalls = new Set(state.walls);
      newWalls.delete(action.payload);
      return {
        ...state,
        walls: newWalls
      };
    case 'CLEAR_WALLS':
      return {
        ...state,
        walls: new Set()
      };
    case 'CLEAR_PATH':
      return {
        ...state,
        visitedNodes: [],
        shortestPath: []
      };
    case 'TOGGLE_WEIGHT_PLACEMENT':
      return {
        ...state,
        isPlacingWeights: !state.isPlacingWeights,
        isPlacingStart: false,
        isPlacingEnd: false
      };
    case 'ADD_WEIGHTED_NODE':
      const weightedNodes = new Set(state.weightedNodes);
      const nodeKey = `${action.payload.row}-${action.payload.col}`;
      weightedNodes.add(nodeKey);
      return {
        ...state,
        weightedNodes
      };
    case 'REMOVE_WEIGHTED_NODE':
      const newWeightedNodes = new Set(state.weightedNodes);
      const removeKey = `${action.payload.row}-${action.payload.col}`;
      newWeightedNodes.delete(removeKey);
      return {
        ...state,
        weightedNodes: newWeightedNodes
      };
    case 'CLEAR_WEIGHTED_NODES':
      return {
        ...state,
        weightedNodes: new Set()
      };
    case 'SET_PLACING_START':
      return {
        ...state,
        isPlacingStart: action.payload
      };
    case 'SET_PLACING_END':
      return {
        ...state,
        isPlacingEnd: action.payload
      };
    case 'SET_MOUSE_PRESSED':
      return {
        ...state,
        isMousePressed: action.payload
      };
    case 'SET_VISITED_NODES':
      return {
        ...state,
        visitedNodes: action.payload
      };
    case 'SET_SHORTEST_PATH':
      return {
        ...state,
        shortestPath: action.payload
      };
    case 'SET_WEIGHT_RANGE':
      return {
        ...state,
        minWeight: action.payload.min,
        maxWeight: action.payload.max
      };
    case 'RESET_PATHFINDER':
      return {
        ...initialState,
        activeAlgorithm: state.activeAlgorithm
      };
    default:
      return state;
  }
}

export default pathfinderReducer;