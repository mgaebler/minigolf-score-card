import { useState } from "react";
import { SwipeableViews } from "../../components/SwipeableViews";
import ScoreCardComp from "../ScoreCard/ScoreCard";
import type { ScoreCard } from "../../store/models/ScoreCard";

import { AppBar, Tabs, Tab, Fab, Zoom } from "@mui/material";
import { green } from "@mui/material/colors";
import { useTheme } from "@mui/material/styles";
import ForwardIcon from "@mui/icons-material/Forward";
import FaceIcon from "@mui/icons-material/Face";

import { type IGame, gameIsComplete } from "../../store/models/Game";
import { setGameFinished } from "../../store/actions/gameActions";
import { changeRoute } from "../../store/actions/navigationActions";
import { GameRanking } from "./GameRanking";
import { useDispatch } from "react-redux";
import { FixedBottomContainer } from "../../components/BottomMenu";
import { GameMenu } from "./GameMenu";
import { addGameToHistory } from "../../store/actions/gamesHistoryActions";

const Game = (props: { game: IGame }) => {
  const { game } = props;
  const theme = useTheme();
  const dispatch = useDispatch();
  const { scoreCards } = game;
  const [scoreCardIndex, setScoreCardIndex] = useState(0);
  const transitionDuration = {
    enter: theme.transitions.duration.enteringScreen,
    exit: theme.transitions.duration.leavingScreen,
  };

  const handleFabPress = () => {
    setScoreCardIndex(getNextScoreCardIndex());
  };

  const handleChange = (_: React.SyntheticEvent, newIndex: number) =>
    setScoreCardIndex(newIndex);

  const getNextScoreCardIndex = (): number => {
    return scoreCardIndex === scoreCards.length - 1 ? 0 : scoreCardIndex + 1;
  };

  const routeToRanking = () => {
    dispatch(setGameFinished());
    dispatch(addGameToHistory(game));
    dispatch(changeRoute(GameRanking.route));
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
          }ms`,
        }}
        unmountOnExit
      >
        <Fab size="medium" variant="extended" onClick={handleFabPress}>
          <ForwardIcon sx={{ mr: 0.5 }} />
          {getNextPlayer().name}
        </Fab>
      </Zoom>
    ));

  const renderFinishFab = () => (
    <Fab
      size="medium"
      variant="extended"
      sx={{
        ml: 1,
        color: "common.white",
        backgroundColor: green[500],
        "&:hover": { backgroundColor: green[600] },
      }}
      onClick={routeToRanking}
    >
      Finish Game
    </Fab>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        width: "100%",
      }}
    >
      <AppBar position="static" color="default">
        <Tabs
          value={scoreCardIndex}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          {scoreCards.map((scoreCard) => (
            <Tab
              key={scoreCard.id}
              label={`${scoreCard.player.name} (${scoreCard.totalScore})`}
              icon={<FaceIcon style={{ color: scoreCard.player.color }} />}
              sx={{ minHeight: 56, py: 0.5 }}
            />
          ))}
        </Tabs>
      </AppBar>

      <div style={{ flex: 1, overflow: "hidden" }}>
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
      </div>

      <FixedBottomContainer>
        {!gameIsComplete(game) ? renderPlayerFabs() : renderFinishFab()}
        <GameMenu />
      </FixedBottomContainer>
    </div>
  );
};

Game.route = "main-game";

export { Game };
