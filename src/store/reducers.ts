import { combineReducers } from "redux";
import { gameReducer as game } from "./actions/game/gameReducer";
import {
  navigationReducer as navigation,
  NavigationState
} from "./actions/navigationActions";
import {
  playerSetupReducer as playerSetup,
  PlayerSetupState
} from "./actions/playerSetup/playerSetupReducer";
import { gamesHistoryReducer as gamesHistory } from "./actions/gamesHistory";
import { IGame } from "./models/Game";

export interface ApplicationState {
  game?: IGame;
  navigation?: NavigationState;
  playerSetup: PlayerSetupState;
  gamesHistory?: IGame[];
}

export default combineReducers({
  game,
  navigation,
  playerSetup,
  gamesHistory
});
