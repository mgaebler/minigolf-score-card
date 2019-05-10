import React from "react";

import ScoreCardBody from "./ScoreCardBodyFlex";
import { ScoreCard } from "../../store/models/ScoreCard";
import { Card, CardContent } from "@material-ui/core";

const ScoreCardComp = ({
  scoreCard,
  active
}: {
  scoreCard: ScoreCard;
  active: boolean;
}) => {
  return (
    <Card style={{ borderRadius: 0 }}>
      {/* <ScoreCardHeader scoreCard={scoreCard} /> */}
      <CardContent style={{ padding: 0 }}>
        <ScoreCardBody scoreCard={scoreCard} active={active} />
      </CardContent>
    </Card>
  );
};

export default ScoreCardComp;
