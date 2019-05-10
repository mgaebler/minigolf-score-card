import "./boostrap";
import React from "react";
import { Provider } from "react-redux";

import "./App.css";
import CssBaseline from "@material-ui/core/CssBaseline";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import configureStore from "./store/configureStore";
import { loadState, saveState } from "./store/localstorage";

import { initialPlayerSetupState } from "./store/actions/playerSetup/playerSetupReducer";
import { Routes } from "./Routes";
import throttle from "lodash.throttle";

const theme = createMuiTheme({
  typography: {
    useNextVariants: true
  }
});

const persistedState = loadState();
const initialState = { playerSetup: initialPlayerSetupState };
const store = configureStore({ ...initialState, ...persistedState });

// persist on every store change but limit writes to 1 per second
store.subscribe(
  throttle(() => {
    const state = store.getState();
    const { navigation, game, playerSetup, gamesHistory } = state;

    saveState({
      ...initialState,
      navigation,
      game,
      playerSetup,
      gamesHistory
    });
  }, 1000)
);

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        <Routes />
      </MuiThemeProvider>
    </Provider>
  );
};

export default App;
