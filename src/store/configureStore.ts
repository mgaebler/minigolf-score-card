import { applyMiddleware, compose, createStore, Store } from "redux";
import rootReducer, { ApplicationState } from "./reducers";

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__: any;
  }
}

export default function configureStore(
  preloadedState: ApplicationState
): Store<ApplicationState> {
  const middlewares: any[] = [];
  const middlewareEnhancer = applyMiddleware(...middlewares);

  const enhancers = [middlewareEnhancer];

  const c = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
  const composedEnhancers = c(...enhancers);

  const store = createStore(rootReducer, preloadedState, composedEnhancers);

  return store;
}
