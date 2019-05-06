import React from "react";
import { ScoreCard } from "../../models/ScoreCard";

const ScoreCardHeader = ({ scoreCard }: { scoreCard: ScoreCard }) => (
  <div>{scoreCard.player.name}</div>
);

export default ScoreCardHeader;
