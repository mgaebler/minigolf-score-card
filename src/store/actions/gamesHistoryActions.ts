import { IGame } from "../models/Game";
import {
  createStandardAction,
  createReducer,
  ActionType
} from "typesafe-actions";

export const addGameToHistory = createStandardAction(
  "games-history/ADD_GAME_TO_HISTORY"
)<IGame>();

type GameHistoryActionType = ActionType<typeof addGameToHistory>;

// prettier-ignore
export const gamesHistoryReducer = createReducer<IGame[], GameHistoryActionType>([])
  .handleAction(addGameToHistory, (state, action) => ([...state, action.payload]))
