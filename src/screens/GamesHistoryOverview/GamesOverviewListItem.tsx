import { Grid, Typography, Divider } from "@mui/material";
import type { IGame } from "../../store/models/Game";
import FaceIcon from "@mui/icons-material/Face";
import { format } from "date-fns";

export default function GamesOverviewListItem({ game }: { game: IGame }) {
  const startDate = game.startDate
    ? format(new Date(game.startDate), "PPp")
    : "";
  return (
    <div style={{ marginBottom: 8 }}>
      <Typography>{startDate}</Typography>
      <Divider />
      <Grid container spacing={1} justifyContent="center">
        {game.scoreCards.map((card) => (
          <Grid item key={card.id}>
            <FaceIcon style={{ color: card.player.color }} />
            <Typography>{`${card.player.name} (${card.totalScore})`}</Typography>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
