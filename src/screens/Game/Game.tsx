import { useState } from "react";
import { SwipeableViews } from "../../components/SwipeableViews";
import ScoreCardComp from "../ScoreCard/ScoreCard";
import type { ScoreCard } from "../../store/models/ScoreCard";

import { AppBar, Toolbar, Tabs, Tab, Fab, Zoom, Box } from "@mui/material";
import { green, grey } from "@mui/material/colors";
import { useTheme } from "@mui/material/styles";
import ForwardIcon from "@mui/icons-material/Forward";
import FaceIcon from "@mui/icons-material/Face";

import { type IGame, gameIsComplete } from "../../store/models/Game";
import { getTotalScore } from "../../store/models/ScoreCard";
import { setGameFinished } from "../../store/actions/gameActions";
import { changeRoute } from "../../store/actions/navigationActions";
import { GameRanking } from "./GameRanking";
import { useDispatch } from "react-redux";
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

  const currentScoreCard = scoreCards[scoreCardIndex];
  const currentTotal = currentScoreCard
    ? getTotalScore(currentScoreCard.entries)
    : 0;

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
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Tabs
            value={scoreCardIndex}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ flex: 1 }}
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
          <GameMenu />
        </Box>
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

      <Box
        sx={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 1,
          borderTop: `thin solid ${grey[300]}`,
          backgroundColor: "background.paper",
          paddingBottom: "calc(8px + env(safe-area-inset-bottom))",
        }}
      >
        <Box sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
          Total: {currentTotal}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {!gameIsComplete(game) ? (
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
            ))
          ) : (
            <Fab
              size="medium"
              variant="extended"
              sx={{
                color: "common.white",
                backgroundColor: green[500],
                "&:hover": { backgroundColor: green[600] },
              }}
              onClick={routeToRanking}
            >
              Finish Game
            </Fab>
          )}
        </Box>
      </Box>
    </div>
  );
};

Game.route = "main-game";

export { Game };
