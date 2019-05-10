import { IGame } from "../models/Game";

// actions
const ADD_GAME_TO_HISTORY = "games-history/ADD_GAME_TO_HISTORY";
interface AddGameAction {
  type: typeof ADD_GAME_TO_HISTORY;
  payload: IGame;
}
export const addGameToHistory = (game: IGame): AddGameAction => ({
  type: ADD_GAME_TO_HISTORY,
  payload: game
});

type GamesHistoryTypes = AddGameAction;

// reducer
export const gamesHistoryReducer = (
  state: IGame[] = [],
  action: GamesHistoryTypes
) => {
  switch (action.type) {
    case ADD_GAME_TO_HISTORY:
      const game = action.payload;
      return [...state, game];

    default:
      return state;
  }
};
