import { PlayerSetup } from "./screens/PlayerSetup/PlayerSetup";
import { Game } from "./screens/Game/Game";
import { GameRanking } from "./screens/Game/GameRanking";
import { Screen } from "./screens/Screen";
import { StartScreen } from "./screens/StartScreen";
import { GamesOverview } from "./screens/GamesHistoryOverview/GamesOverview";
import { Background } from "./components/Background";

import { useSelector } from "react-redux";

import type { ApplicationState } from "./store/reducers";

import { Credits } from "./screens/Credits";

export const Routes = () => {
  const { navigation, game } = useSelector((state: ApplicationState) => state);

  return (
    <div className="App">
      <Background>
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
          <GamesOverview />
        </Screen>

        <Screen active={navigation.route === Credits.route}>
          <Credits />
        </Screen>
      </Background>
    </div>
  );
};
