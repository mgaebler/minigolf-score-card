import React from "react";
import ScoreCardHeader from "./ScoreCardHeader";
import ScoreCardBody from "./ScoreCardBody";
import Grid from "@material-ui/core/Grid";
import { ScoreCard } from "../../models/ScoreCard";

const ScoreCardComp = ({ scoreCard }: { scoreCard: ScoreCard }) => {
  return (
    <Grid container direction="column" justify="center" alignItems="center">
      <ScoreCardHeader scoreCard={scoreCard} />
      <ScoreCardBody scoreCard={scoreCard} />
    </Grid>
  );
};

export default ScoreCardComp;
