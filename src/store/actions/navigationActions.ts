export interface NavigationState {
  route: string;
}

export const initialNavigationState = { route: "start-screen" };

const CHANGE_ROUTE = "navigation/CHANGE_ROUTE";
interface NavigationAction {
  type: typeof CHANGE_ROUTE;
  payload: { route: string };
}
export const changeRoute = (route: string): NavigationAction => ({
  type: CHANGE_ROUTE,
  payload: { route }
});

export function navigationReducer(
  state = initialNavigationState,
  action: NavigationAction
): NavigationState {
  switch (action.type) {
    case CHANGE_ROUTE:
      return { ...state, route: action.payload.route };
    default:
      return state;
  }
}
