import {
  PlayerSetupTypes,
  SET_HOLES_TO_PLAY,
  UPDATE_PLAYER_SLOT,
  PlayerSlot
} from "./playerSetupActions";

import { red, blue, green, amber } from "@material-ui/core/colors";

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

export function playerSetupReducer(
  state = initialPlayerSetupState,
  action: PlayerSetupTypes
) {
  switch (action.type) {
    case SET_HOLES_TO_PLAY:
      return { ...state, holesToPlay: action.payload };
    case UPDATE_PLAYER_SLOT:
      const { id, name } = action.payload;
      const updatedSlots: PlayerSlot[] = state.playerSlots.map(
        (slot: PlayerSlot, key: number): PlayerSlot =>
          key === id ? { ...slot, name } : slot
      );
      return { ...state, playerSlots: updatedSlots };
    default:
      return state;
  }
}
