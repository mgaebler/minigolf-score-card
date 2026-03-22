import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { red, blue, green, amber } from "@mui/material/colors";

export interface PlayerSlot {
  color: string;
  name: string;
}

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
    { name: "", color: amber[500] },
  ],
};

const playerSetupSlice = createSlice({
  name: "playerSetup",
  initialState: initialPlayerSetupState,
  reducers: {
    setHolesToPlay(state, action: PayloadAction<number>) {
      state.holesToPlay = Number(action.payload);
    },
    updatePlayerSlot(
      state,
      action: PayloadAction<{ id: number; name: string }>,
    ) {
      const { id, name } = action.payload;
      state.playerSlots[id].name = name;
    },
  },
});

export const { setHolesToPlay, updatePlayerSlot } = playerSetupSlice.actions;
export const playerSetupReducer = playerSetupSlice.reducer;
