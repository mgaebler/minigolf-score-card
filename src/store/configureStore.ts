import { configureStore } from "@reduxjs/toolkit";
import rootReducer, { type ApplicationState } from "./reducers";

export default function createAppStore(
  preloadedState: Partial<ApplicationState>,
) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ serializableCheck: false }),
  });
}
