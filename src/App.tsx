import "@fontsource/roboto";
import { Provider } from "react-redux";

import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import createAppStore from "./store/configureStore";
import { loadState, saveState } from "./store/localstorage";
import { initialPlayerSetupState } from "./store/actions/playerSetupActions";
import { initialNavigationState } from "./store/actions/navigationActions";
import { initialGameState } from "./store/actions/gameActions";
import { Routes } from "./Routes";

const theme = createTheme();

const persistedState = loadState();
const initialState = {
  playerSetup: initialPlayerSetupState,
  navigation: initialNavigationState,
  game: initialGameState,
  gamesHistory: [] as any[],
};
const store = createAppStore({ ...initialState, ...persistedState });

let saveScheduled = false;
store.subscribe(() => {
  if (!saveScheduled) {
    saveScheduled = true;
    setTimeout(() => {
      saveScheduled = false;
      saveState(store.getState());
    }, 1000);
  }
});

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Routes />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
