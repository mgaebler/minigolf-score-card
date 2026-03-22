import FaceIcon from "@mui/icons-material/Face";
import { CardHeader } from "@mui/material";
import type { ScoreCard } from "../../store/models/ScoreCard";

export const ScoreCardHeader = ({ scoreCard }: { scoreCard: ScoreCard }) => (
  <CardHeader
    style={{ backgroundColor: scoreCard.player.color }}
    avatar={<FaceIcon fontSize="large" />}
    title={`${scoreCard.player.name} ${scoreCard.complete ? "(finished)" : ""}`}
  />
);
