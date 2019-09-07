import React from "react";

import { PlayerSetup } from "./screens/PlayerSetup/PlayerSetup";
import { Game } from "./screens/Game/Game";
import { GameRanking } from "./screens/Game/GameRanking";
import { Screen } from "./screens/Screen";
import { StartScreen } from "./screens/StartScreen";
import { GamesOverview } from "./screens/GamesHistoryOverview/GamesOverview";
import { Background } from "./components/Background";

import { useSelector } from "react-redux";

import { ApplicationState } from "./store/reducers";

import { Credits } from "./screens/Credits";

export const Routes = () => {
  const { navigation, game } = useSelector((state: ApplicationState) => state);

  return (
    <div className="App">
      {navigation && game && (
        <Background>
          {/* <Button onClick={setMockState}>Mock</Button> */}
          <Screen active={navigation.route === StartScreen.route}>
            <StartScreen />
          </Screen>

          <Screen active={navigation.route === PlayerSetup.route}>
            <PlayerSetup />
          </Screen>

          <Screen active={navigation.route === Game.route}>
            <Game game={game} />
          </Screen>

          <Screen active={navigation.route === GameRanking.route}>
            <GameRanking game={game} />
          </Screen>

          <Screen active={navigation.route === GamesOverview.route}>
            {/* use games in reverse order to make sure the last stands on top */}
            <GamesOverview />
          </Screen>

          <Screen active={navigation.route === Credits.route}>
            {/* use games in reverse order to make sure the last stands on top */}
            <Credits />
          </Screen>
        </Background>
      )}
    </div>
  );
};
