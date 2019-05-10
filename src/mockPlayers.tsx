import { Player } from "./store/models/Player";
import { green, blue, red } from "@material-ui/core/colors";
export const mockPlayers = [
  new Player("Hans", green[500]),
  new Player("Ina", blue[500]),
  new Player("Ingo", red[500])
];
