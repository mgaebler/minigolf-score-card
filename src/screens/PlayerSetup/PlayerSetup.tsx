import { Button, Typography, Grid, TextField } from "@mui/material";

import FaceIcon from "@mui/icons-material/Face";
import MenuLayout from "../../layouts/MenuLayout";
import { grey } from "@mui/material/colors";
import { changeRoute } from "../../store/actions/navigationActions";
import { StartScreen } from "../StartScreen";
import {
  setHolesToPlay,
  updatePlayerSlot,
  type PlayerSlot,
  type PlayerSetupState,
} from "../../store/actions/playerSetupActions";
import { useDispatch, useSelector } from "react-redux";
import type { ApplicationState } from "../../store/reducers";
import { setScoreCards } from "../../store/actions/gameActions";
import { Game } from "../Game/Game";

import clipboard from "../../assets/icons/svg/009-clipboard.svg";
import golfHole from "../../assets/icons/svg/006-golf-hole.svg";

import { HoleMenu } from "./HoleMenu";

const PlayerSetup = () => {
  const dispatch = useDispatch();

  const onFinish = (slots: PlayerSlot[], numberOfHolesToPlay: number) => {
    dispatch(setScoreCards({ slots, numberOfHoles: numberOfHolesToPlay }));
    dispatch(changeRoute(Game.route));
  };

  const navigateToMenu = () => dispatch(changeRoute(StartScreen.route));

  const { playerSlots, holesToPlay } = useSelector(
    (state: ApplicationState): PlayerSetupState => state.playerSetup,
  );

  const handlePlayerSlotOnChange = (id: number, name: string) =>
    dispatch(updatePlayerSlot({ id, name }));

  const formIsValid: boolean = Boolean(
    playerSlots.find((slot) => slot.name.length > 0),
  );

  return (
    <MenuLayout>
      <Grid container direction="column" alignItems="center" spacing={2}>
        <Grid item>
          <Typography variant="h2">
            <img src={clipboard} width={64} height={64} alt="clipboard" />
          </Typography>
        </Grid>

        <Grid item>
          <Typography variant="h5" align="center">
            Please enter your names:
          </Typography>
          {playerSlots.map((slot, key) => (
            <Grid
              key={`slot-${key}`}
              container
              spacing={1}
              alignItems="flex-end"
              justifyContent="center"
            >
              <Grid item>
                <FaceIcon
                  style={{ color: slot.name ? slot.color : grey[500] }}
                />
              </Grid>
              <Grid item>
                <TextField
                  className="player-input"
                  label={`Player ${key + 1}`}
                  value={slot.name}
                  variant="standard"
                  onChange={(e) =>
                    handlePlayerSlotOnChange(key, e.target.value.trim())
                  }
                />
              </Grid>
            </Grid>
          ))}
        </Grid>

        <Grid item>
          <Typography variant="h5" align="center">
            How many holes <br /> would you like to play?
          </Typography>
          <Grid
            container
            spacing={1}
            alignItems="center"
            justifyContent="center"
          >
            <Grid item>
              <img src={golfHole} width={32} height={32} alt="golf hole" />
            </Grid>
            <Grid item>
              <HoleMenu
                value={holesToPlay}
                onChange={(value) => dispatch(setHolesToPlay(value))}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            disabled={!formIsValid}
            size="large"
            variant="contained"
            color="primary"
            onClick={() =>
              onFinish(
                playerSlots.filter((slot) => slot.name),
                holesToPlay,
              )
            }
          >
            Start game
          </Button>
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            color="primary"
            onClick={navigateToMenu}
          >
            Back to Menu
          </Button>
        </Grid>
      </Grid>
    </MenuLayout>
  );
};

PlayerSetup.route = "player-setup";

export { PlayerSetup };
