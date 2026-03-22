import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IGame } from "../models/Game";

const gamesHistorySlice = createSlice({
  name: "gamesHistory",
  initialState: [] as IGame[],
  reducers: {
    addGameToHistory(state, action: PayloadAction<IGame>) {
      state.push(action.payload);
    },
  },
});

export const { addGameToHistory } = gamesHistorySlice.actions;
export const gamesHistoryReducer = gamesHistorySlice.reducer;
