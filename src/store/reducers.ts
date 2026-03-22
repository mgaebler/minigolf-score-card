import { combineReducers } from "@reduxjs/toolkit";
import { gameReducer as game } from "./actions/gameActions";
import {
  navigationReducer as navigation,
  type NavigationState,
} from "./actions/navigationActions";
import {
  playerSetupReducer as playerSetup,
  type PlayerSetupState,
} from "./actions/playerSetupActions";
import { gamesHistoryReducer as gamesHistory } from "./actions/gamesHistoryActions";
import type { IGame } from "./models/Game";

export interface ApplicationState {
  game: IGame;
  navigation: NavigationState;
  playerSetup: PlayerSetupState;
  gamesHistory: IGame[];
}

export default combineReducers({
  game,
  navigation,
  playerSetup,
  gamesHistory,
});
