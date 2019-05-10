import { ApplicationState } from "./reducers";

const lsStateKey: string = "state";

export function loadState(): ApplicationState | undefined {
  try {
    const serializedState = localStorage.getItem(lsStateKey);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
}

export function saveState(state: ApplicationState | undefined) {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(lsStateKey, serializedState);
  } catch (err) {}
}
