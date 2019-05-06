import React, { useState } from "react";
import "./App.css";
import CssBaseline from "@material-ui/core/CssBaseline";

import ScoreCardComp from "./container/ScoreCard/ScoreCard";
import { Game } from "./models/Game";
import { Player } from "./models/Player";
import { PlayerSetup } from "./container/PlayerSetup";

const App: React.FC = () => {
  const game = new Game();
  const [, updateState] = useState();
  return (
    <div className="App">
      <CssBaseline />
      {game.players.length === 0 ? (
        <PlayerSetup
          onFinish={(playersNames) => {
            game.setPlayers(
              playersNames.map((playerName) => new Player(playerName))
            );
            updateState(0);
          }}
        />
      ) : (
        game.scoreCards.map((scoreCard) => (
          <ScoreCardComp key={scoreCard.player.name} scoreCard={scoreCard} />
        ))
      )}
    </div>
  );
};

export default App;
