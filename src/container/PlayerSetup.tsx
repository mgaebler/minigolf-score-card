import React, { useState } from "react";

import { Player } from "../models/Player";
import { Grid, Button, Typography } from "@material-ui/core";

interface Props {
  onFinish: (players: string[]) => void;
}

export const PlayerSetup = ({ onFinish }: Props) => {
  const [playerNames, setPlayerNames] = useState([""]);
  const reducePlayerNames = (playerNames: string[], newPlayer: string) => {
    setPlayerNames([...playerNames, newPlayer]);
  };
  const enterKeyPress = (e: any) => {
    if (e.keyCode == 13) {
      reducePlayerNames(playerNames, e.target.value);
      e.target.value = "";
    }
  };
  return (
    <Grid container direction="column" justify="center" alignItems="center">
      <div>
        <Typography variant="h1">Setup</Typography>{" "}
      </div>
      <div>
        {playerNames.map((name) => (
          <div>{name}</div>
        ))}
      </div>
      <div>
        <input
          type="text"
          onKeyDown={enterKeyPress}
          placeholder="Type in name"
        />
      </div>

      <Button onClick={() => onFinish(playerNames)}>Finished</Button>
    </Grid>
  );
};
