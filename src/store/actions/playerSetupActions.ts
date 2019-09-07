import { red, blue, green, amber } from "@material-ui/core/colors";

import {
  createStandardAction,
  ActionType,
  createReducer
} from "typesafe-actions";

export interface PlayerSlot {
  color: string;
  name: string;
}

// prettier-ignore
export const setHolesToPlay = createStandardAction('playerSetup/SET_HOLES_TO_PLAY')<number>()
// prettier-ignore
export const updatePlayerSlot = createStandardAction('playerSetup/UPDATE_PLAYER_SLOT')<{ id: number; name: string }>()

export const actions = { setHolesToPlay, updatePlayerSlot };

type PlayerSetupActionType = ActionType<typeof actions>;

export interface PlayerSetupState {
  holesToPlay: number;
  playerSlots: PlayerSlot[];
}

export const initialPlayerSetupState: PlayerSetupState = {
  holesToPlay: 18,
  playerSlots: [
    { name: "", color: red[500] },
    { name: "", color: blue[500] },
    { name: "", color: green[500] },
    { name: "", color: amber[500] }
  ]
};

// prettier-ignore
export const playerSetupReducer = createReducer<PlayerSetupState, PlayerSetupActionType>(initialPlayerSetupState)
  .handleAction(actions.setHolesToPlay, (state, action) => ({ ...state, holesToPlay: Number(action.payload) }))
  .handleAction(actions.updatePlayerSlot, (state, action) => {
    const { id, name } = action.payload;
      const updatedSlots: PlayerSlot[] = state.playerSlots.map(
        (slot: PlayerSlot, key: number): PlayerSlot =>
          key === id ? { ...slot, name } : slot
      );
      return { ...state, playerSlots: updatedSlots };
  })
