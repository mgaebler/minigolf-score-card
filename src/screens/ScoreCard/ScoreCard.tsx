import ScoreCardBody from "./ScoreCardBodyFlex";
import type { ScoreCard } from "../../store/models/ScoreCard";
import { Card, CardContent } from "@mui/material";

const ScoreCardComp = ({
  scoreCard,
  active,
}: {
  scoreCard: ScoreCard;
  active: boolean;
}) => {
  return (
    <Card style={{ borderRadius: 0, width: "100%" }}>
      <CardContent style={{ padding: 0 }} sx={{ "&:last-child": { pb: 0 } }}>
        <ScoreCardBody scoreCard={scoreCard} active={active} />
      </CardContent>
    </Card>
  );
};

export default ScoreCardComp;
