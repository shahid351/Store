import { createStore, applyMiddleware, combineReducers, compose } from "redux";
import thunk from "redux-thunk/dist/redux-thunk.js"; // ✅ Direct path workaround

import { cartReducer } from "./reducers/cartReducer";
import { getProductDetailsReducer, getProductReducer } from "./reducers/productReducer";

// Root reducer
const rootReducer = combineReducers({
  cart: cartReducer,
  getProducts: getProductReducer,
  getProductDetails: getProductDetailsReducer,
});

// Redux DevTools fallback
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// Middleware
const middleware = [thunk];

// Store
const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(...middleware))
);

export default store;
