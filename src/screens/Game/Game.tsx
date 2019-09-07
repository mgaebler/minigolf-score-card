import React, { useState } from "react";
import { makeStyles, useTheme } from "@material-ui/styles";
import clsx from "clsx";
import SwipeableViews from "react-swipeable-views";
import ScoreCardComp from "../ScoreCard/ScoreCard";
import { ScoreCard } from "../../store/models/ScoreCard";

import { Grid, AppBar, Tabs, Tab } from "@material-ui/core";
import green from "@material-ui/core/colors/green";
import Zoom from "@material-ui/core/Zoom";
import Fab from "@material-ui/core/Fab";
import ForwardIcon from "@material-ui/icons/Forward";
import FaceIcon from "@material-ui/icons/Face";

import { Theme } from "@material-ui/core/styles/createMuiTheme";
import { IGame, gameIsComplete } from "../../store/models/Game";
import { setGameFinished } from "../../store/actions/gameActions";
import { changeRoute } from "../../store/actions/navigationActions";
import { GameRanking } from "./GameRanking";
import { useDispatch } from "react-redux";
import { FixedBottomContainer } from "../../components/BottomMenu";
import { GameMenu } from "./GameMenu";
import { addGameToHistory } from "../../store/actions/gamesHistoryActions";

const useStyles = makeStyles((theme) => {
  return {
    root: {
      backgroundColor: theme.palette.background.paper,
      width: 500,
      position: "relative",
      minHeight: 200
    },

    menuItem: { marginLeft: theme.spacing.unit },
    fabGreen: {
      color: theme.palette.common.white,
      backgroundColor: green[500],
      "&:hover": {
        backgroundColor: green[600]
      }
    }
  };
});

const Game = (props: { game: IGame }) => {
  const { game } = props;
  const classes = useStyles();
  const theme = useTheme<Theme>();

  const dispatch = useDispatch();
  const { scoreCards } = game;
  const [scoreCardIndex, setScoreCardIndex] = useState(0);
  const transitionDuration = {
    enter: theme.transitions.duration.enteringScreen,
    exit: theme.transitions.duration.leavingScreen
  };

  const handleFabPress = () => {
    setScoreCardIndex(getNextScoreCardIndex());
  };

  const handleChange = (change: React.ChangeEvent<{}>, newIndex: number) =>
    setScoreCardIndex(newIndex);

  const getNextScoreCardIndex = (): number => {
    //TODO: next player should depend on score
    return scoreCardIndex === scoreCards.length - 1 ? 0 : scoreCardIndex + 1;
  };

  const routeToRanking = () => {
    dispatch && dispatch(setGameFinished());
    dispatch && dispatch(addGameToHistory(game));
    dispatch && dispatch(changeRoute(GameRanking.route));
  };

  const getNextPlayer = () => scoreCards[getNextScoreCardIndex()].player;

  const renderPlayerFabs = () =>
    scoreCards.map((scoreCard, index) => (
      <Zoom
        key={scoreCard.id}
        in={scoreCardIndex === index}
        timeout={transitionDuration}
        style={{
          transitionDelay: `${
            scoreCardIndex === index ? transitionDuration.exit : 0
          }ms`
        }}
        unmountOnExit
      >
        <Fab variant="extended" onClick={handleFabPress}>
          <ForwardIcon />
          {getNextPlayer().name}
        </Fab>
      </Zoom>
    ));

  const renderFinishFab = () => (
    <Fab
      variant="extended"
      className={clsx(classes.menuItem, classes.fabGreen)}
      onClick={routeToRanking}
    >
      Finish Game
    </Fab>
  );
  return (
    <Grid container direction="row" justify="center" alignItems="center">
      <AppBar position="static" color="default">
        <Tabs value={scoreCardIndex} onChange={handleChange}>
          {scoreCards.map((scoreCard) => (
            <Tab
              key={scoreCard.id}
              label={`${scoreCard.player.name} (${scoreCard.totalScore})`}
              color={scoreCard.player.color}
              icon={<FaceIcon style={{ color: scoreCard.player.color }} />}
            />
          ))}
        </Tabs>
      </AppBar>
      <SwipeableViews
        index={scoreCardIndex}
        onChangeIndex={(index) => setScoreCardIndex(index)}
      >
        {scoreCards.map((scoreCard: ScoreCard, key) => (
          <ScoreCardComp
            key={scoreCard.player.name}
            scoreCard={scoreCard}
            active={scoreCardIndex === key}
          />
        ))}
      </SwipeableViews>

      <FixedBottomContainer>
        {!gameIsComplete(game) ? renderPlayerFabs() : renderFinishFab()}
        <GameMenu className={classes.menuItem} />
      </FixedBottomContainer>
    </Grid>
  );
};

Game.route = "main-game";

export { Game };
