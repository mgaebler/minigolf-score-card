import React from "react";
import FaceIcon from "@material-ui/icons/Face";
import { CardHeader } from "@material-ui/core";
import { ScoreCard } from "../../store/models/ScoreCard";

export const ScoreCardHeader = ({ scoreCard }: { scoreCard: ScoreCard }) => (
  <CardHeader
    style={{ backgroundColor: scoreCard.player.color }}
    avatar={<FaceIcon fontSize="large" />}
    title={`${scoreCard.player.name} ${scoreCard.complete ? "(finished)" : ""}`}
  />
);
