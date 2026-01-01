import {
  legacy_createStore,
  applyMiddleware,
  compose,
  combineReducers,
} from "redux";
import thunk from "redux-thunk";
import reducer from "../reducers/reducer";
import questionReducer from "../reducers/questionReducer";

// export const rootReducer = combineReducers({ ...reducer, ...questionReducer });

// const store = legacy_createStore(reducer, undefined, applyMiddleware(thunk));
// configure middlewares
// compose enhancers
const enhancer = compose(applyMiddleware(thunk));

// create store
const store = legacy_createStore(reducer, undefined, enhancer);
// const store = legacy_createStore(rootReducer, applyMiddleware(thunk));

export default store;
