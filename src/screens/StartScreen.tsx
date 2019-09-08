import React from "react";
import { Button, Typography, Grid } from "@material-ui/core";

import MenuLayout from "../layouts/MenuLayout";

import { changeRoute } from "../store/actions/navigationActions";
import { PlayerSetup } from "./PlayerSetup/PlayerSetup";
import { GamesOverview } from "./GamesHistoryOverview/GamesOverview";
import { Credits } from "./Credits";
import { useDispatch } from "react-redux";
import clipboard from "../assets/icons/svg/009-clipboard.svg";
import golfHole from "../assets/icons/svg/006-golf-hole.svg";

const StartScreen = () => {
  const dispatch = useDispatch();
  return (
    <MenuLayout>
      <Grid container direction="column" alignItems="center" spacing={16}>
        <Grid item>
          <Typography variant="h1" style={{ paddingTop: 24 }}>
            <img src={golfHole} width={64} height={64} alt="golf hole" />
            <img src={clipboard} width={64} height={64} alt="clipboard" />
          </Typography>
        </Grid>

        <Grid item>
          <Typography variant="h4" align="center">
            Minigolf Scorecard
          </Typography>
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            variant="contained"
            color="primary"
            onClick={() => dispatch && dispatch(changeRoute(PlayerSetup.route))}
          >
            New Game
          </Button>
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            color="primary"
            onClick={() =>
              dispatch && dispatch(changeRoute(GamesOverview.route))
            }
          >
            Games History
          </Button>
        </Grid>
        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            color="primary"
            onClick={() => dispatch && dispatch(changeRoute(Credits.route))}
          >
            Credits
          </Button>
        </Grid>
      </Grid>
    </MenuLayout>
  );
};

StartScreen.route = "start-screen";

export { StartScreen };
