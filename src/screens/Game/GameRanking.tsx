import React from "react";
import { Button, Typography, Grid } from "@material-ui/core";

import FaceIcon from "@material-ui/icons/Face";
import MenuLayout from "../../layouts/MenuLayout";
import { IGame } from "../../store/models/Game";
import { changeRoute } from "../../store/actions/navigationActions";
import { StartScreen } from "../StartScreen";
import { useDispatch } from "react-redux";

import trophy from "../../assets/icons/svg/003-trophy.svg";

const GameRanking = ({ game }: { game: IGame }) => {
  const { scoreCards } = game;
  const dispatch = useDispatch();
  const rankedScoreCards = scoreCards.sort(
    (cardA, cardB) => cardA.totalScore - cardB.totalScore
  );

  return (
    <MenuLayout>
      <Grid container direction="column" alignItems="center" spacing={16}>
        <Grid item>
          <Typography variant="h1" style={{ paddingTop: 24 }}>
            <img src={trophy} width={80} height={80} alt="trophy" />
          </Typography>
        </Grid>

        <Grid item>
          <Typography variant="h4">Congratulations!</Typography>
        </Grid>

        <Grid item>
          {rankedScoreCards.map((card, key) => (
            <Grid key={card.id} container spacing={8} alignItems="center">
              <Grid item>
                <Typography>
                  {key + 1}
                  {"."}
                </Typography>
              </Grid>
              <Grid item>
                <FaceIcon
                  // show the face icon colored if a name is given
                  style={{ color: card.player.color }}
                />
              </Grid>
              <Grid item>
                <Typography>
                  {`${card.player.name} (${card.totalScore})`}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            variant="contained"
            color="primary"
            onClick={() => dispatch && dispatch(changeRoute(StartScreen.route))}
          >
            Back to menu
          </Button>
        </Grid>
      </Grid>
    </MenuLayout>
  );
};

GameRanking.route = "game-ranking";

export { GameRanking };
