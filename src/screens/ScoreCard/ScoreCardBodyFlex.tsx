import { Grid } from "@mui/material";
import { grey } from "@mui/material/colors";
import { styled } from "@mui/material/styles";
import { useDispatch } from "react-redux";

import {
  type ScoreCard,
  getTotalScore,
  updateEntries as updateEntry,
} from "../../store/models/ScoreCard";
import type { ScoreCardEntry } from "../../store/models/ScoreCardEntry";
import { updateScoreCardEntries } from "../../store/actions/gameActions";
import { ScoreMenu } from "./ScoreMenu";

const Table = styled("div")({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "calc(100dvh - 72px)",
});

const TableHead = styled("div")(({ theme }) => ({
  flexShrink: 0,
  height: 36,
  display: "flex",
  alignItems: "center",
  borderBottom: `thin solid ${grey[500]}`,
  marginTop: theme.spacing(1),
}));

const TableBody = styled("div")({
  flex: 1,
  overflowY: "auto",
  WebkitOverflowScrolling: "touch",
});

const TableFooter = styled("div")(({ theme }) => ({
  flexShrink: 0,
  height: 48,
  display: "flex",
  alignItems: "center",
  borderTop: `thin solid ${grey[500]}`,
}));

const TableRow = styled("div")({
  display: "flex",
  alignItems: "center",
  borderBottom: `thin solid ${grey[200]}`,
  minHeight: 48,
});

const Cell = styled("div")(({ theme }) => ({
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
}));

const ScoreCardBody = ({
  scoreCard,
  active,
}: {
  scoreCard: ScoreCard;
  active: boolean;
}) => {
  const { entries } = scoreCard;
  const dispatch = useDispatch();

  const handleInput = (data: ScoreCardEntry, inputValue: string) => {
    dispatch(
      updateScoreCardEntries({
        id: scoreCard.id,
        entries: updateEntry(entries, {
          id: data.id,
          name: data.name,
          par: data.par,
          score: Number(inputValue),
        }),
      }),
    );
  };

  return (
    <Table>
      <TableHead>
        <Cell sx={{ flex: 1 }}>Hole</Cell>
        <Cell sx={{ flex: 1, textAlign: "center" }}>Score</Cell>
      </TableHead>

      <TableBody>
        {entries.map((entry) => (
          <TableRow key={entry.id}>
            <Cell sx={{ flex: 1 }}>{entry.name}</Cell>
            <Cell sx={{ flex: 1, textAlign: "center" }}>
              <ScoreMenu
                value={Number(entry.score) || 0}
                onChange={(value) => handleInput(entry, value.toString())}
              />
            </Cell>
          </TableRow>
        ))}
      </TableBody>

      <TableFooter>
        <Cell sx={{ flex: 1, fontWeight: "bold" }}>Total:</Cell>
        <Cell sx={{ flex: 1, textAlign: "center", fontWeight: "bold" }}>
          {getTotalScore(entries)}
        </Cell>
      </TableFooter>
    </Table>
  );
};

export default ScoreCardBody;
