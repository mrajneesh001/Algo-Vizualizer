import { combineReducers } from 'redux';
import controlsReducer from './controlsReducer';
import pathfinderReducer from './pathfinderReducer';

const rootReducer = combineReducers({
  controls: controlsReducer,
  pathfinder: pathfinderReducer,
});

export default rootReducer;