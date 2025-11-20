import { createStore } from 'redux';
import rootReducer from './reducers';

const store = createStore(rootReducer);

// Make store available globally for algorithms to check state
if (typeof window !== 'undefined') {
  window.store = store;
}

export default store;