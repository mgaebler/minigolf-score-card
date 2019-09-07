import React from "react";
import { Button, Typography, Grid } from "@material-ui/core";

import MenuLayout from "../../layouts/MenuLayout";
import { IGame } from "../../store/models/Game";
import { changeRoute } from "../../store/actions/navigationActions";
import { StartScreen } from "../StartScreen";
import GamesOverviewListItem from "./GamesOverviewListItem";
import { useDispatch, useSelector } from "react-redux";
import { ApplicationState } from "../../store/reducers";

import yoga from "../../assets/icons/svg/002-yoga.svg";

const GamesOverview = () => {
  const dispatch = useDispatch();
  const backToMenu = () => dispatch(changeRoute(StartScreen.route));
  const games: IGame[] =
    useSelector((state: ApplicationState) => state.gamesHistory) || [];

  return (
    <MenuLayout>
      <Grid container direction="column" alignItems="center" spacing={16}>
        <Grid item>
          <Typography variant="h1" style={{ paddingTop: 24 }}>
            <img src={yoga} width={80} height={80} alt="yoga" />
          </Typography>
        </Grid>

        <Grid item>
          <Typography variant="h4">Latest Games</Typography>
        </Grid>

        <Grid item style={{ width: "100%", height: "50vh", overflowY: "auto" }}>
          {games.map((game) => (
            <GamesOverviewListItem key={game.id} game={game} />
          ))}
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            variant="contained"
            color="primary"
            onClick={backToMenu}
          >
            Back to Menu
          </Button>
        </Grid>
      </Grid>
    </MenuLayout>
  );
};

GamesOverview.route = "games-overview";

export { GamesOverview };
