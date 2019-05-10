export interface PlayerSlot {
  color: string;
  name: string;
}

// set holes
export const SET_HOLES_TO_PLAY = "playerSetup/SET_HOLES_TO_PLAY";

interface SetHolesAction {
  type: typeof SET_HOLES_TO_PLAY;
  payload: number;
}

export const setHolesToPlay = (numberOfHoles: number): SetHolesAction => ({
  type: SET_HOLES_TO_PLAY,
  payload: numberOfHoles
});

// update player
export const UPDATE_PLAYER_SLOT = "playerSetup/UPDATE_PLAYER_SLOT";

interface UpdatePlayerAction {
  type: typeof UPDATE_PLAYER_SLOT;
  payload: { id: number; name: string };
}

export const updatePlayerSlot = (
  id: number,
  name: string
): UpdatePlayerAction => ({
  type: UPDATE_PLAYER_SLOT,
  payload: { id, name }
});

export type PlayerSetupTypes = UpdatePlayerAction | SetHolesAction;
