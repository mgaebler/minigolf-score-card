import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface NavigationState {
  route: string;
}

export const initialNavigationState: NavigationState = {
  route: "start-screen",
};

const navigationSlice = createSlice({
  name: "navigation",
  initialState: initialNavigationState,
  reducers: {
    changeRoute(state, action: PayloadAction<string>) {
      state.route = action.payload;
    },
  },
});

export const { changeRoute } = navigationSlice.actions;
export const navigationReducer = navigationSlice.reducer;
