import React from "react";
import { Button, Typography, Grid } from "@material-ui/core";

import MenuLayout from "../layouts/MenuLayout";

import { changeRoute } from "../store/actions/navigationActions";
import { PlayerSetup } from "./PlayerSetup";
import { GamesOverview } from "./GamesHistoryOverview/GamesOverview";
import { useDispatch } from "react-redux";

const StartScreen = () => {
  const dispatch = useDispatch();
  return (
    <MenuLayout>
      <Grid container direction="column" alignItems="center" spacing={16}>
        <Grid item>
          <Typography variant="h1" style={{ paddingTop: 24 }}>
            <span role="img" aria-label="trophy">
              ⛳️ 🏌️‍♀️
            </span>
          </Typography>
        </Grid>

        <Grid item>
          <Typography variant="h4">Minigolf Scorecard</Typography>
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
      </Grid>
    </MenuLayout>
  );
};

StartScreen.route = "start-screen";

export { StartScreen };
