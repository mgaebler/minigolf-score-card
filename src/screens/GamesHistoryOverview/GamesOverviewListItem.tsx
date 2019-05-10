import React from "react";
import { Grid, Typography, Divider } from "@material-ui/core";
import { IGame } from "../../store/models/Game";
import FaceIcon from "@material-ui/icons/Face";
import moment from "moment";

export default function GamesOverviewListItem({ game }: { game: IGame }) {
  const startDate = moment(game.startDate).format("LLL");
  return (
    <div style={{ marginBottom: 8 }}>
      <Typography>{startDate}</Typography>
      <Divider />
      <Grid container spacing={8} justify="center">
        {game.scoreCards.map((card) => (
          <Grid item key={card.id}>
            <FaceIcon
              // show the face icon colored if a name is given
              style={{ color: card.player.color }}
            />
            <Typography>{`${card.player.name} (${
              card.totalScore
            })`}</Typography>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
