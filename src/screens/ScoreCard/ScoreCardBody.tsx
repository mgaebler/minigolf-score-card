import {
  Table,
  TableHead,
  TableBody,
  TableFooter,
  TableCell,
  TableRow,
  Button,
  Grid,
  Input,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/CheckCircle";
import { grey, green } from "@mui/material/colors";
import { useDispatch } from "react-redux";

import {
  type ScoreCard,
  getTotalScore,
  updateEntries as updateEntry,
} from "../../store/models/ScoreCard";
import type { ScoreCardEntry } from "../../store/models/ScoreCardEntry";
import { updateScoreCardEntries } from "../../store/actions/gameActions";

const ScoreCardBody = ({
  scoreCard,
  active,
}: {
  scoreCard: ScoreCard;
  active: boolean;
}) => {
  const { entries } = scoreCard;
  const dispatch = useDispatch();

  const handleInput = (data: ScoreCardEntry, inputValue: string) =>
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

  const handleAcceptClick = (entry: ScoreCardEntry) => {
    const inputElement = document.getElementById(entry.id) as HTMLInputElement;
    const value = inputElement ? inputElement.value : "0";
    handleInput(entry, value);
  };

  const entryIsValid = (entry: ScoreCardEntry): boolean => {
    return Boolean(entry.score && entry.score <= 7 && entry.score > 0);
  };

  const focusNextEntry = () => {
    const nullScoreEntry = entries.find((entry) => entry.score === 0);
    const entryElement =
      nullScoreEntry && document.getElementById(nullScoreEntry.id);
    entryElement && entryElement.focus();
  };

  setTimeout(() => active && focusNextEntry(), 300);

  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Hole {active && "active"}</TableCell>
          <TableCell colSpan={2}>Score</TableCell>
        </TableRow>
      </TableHead>
      <TableBody style={{ overflowY: "auto" }}>
        {entries.map((entry) => (
          <TableRow hover key={entry.id}>
            <TableCell align="left" component="th" scope="row">
              {entry.name}
            </TableCell>
            <TableCell>
              <Grid container direction="row">
                <Grid item>
                  <Input
                    id={entry.id}
                    type="number"
                    onChange={(e) => handleInput(entry, e.target.value)}
                  />
                </Grid>
                <Grid item />
              </Grid>
            </TableCell>
            <TableCell padding="checkbox">
              <Button onClick={() => handleAcceptClick(entry)}>
                <CheckIcon
                  style={{
                    color: entryIsValid(entry) ? green[500] : grey[500],
                  }}
                />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>total:</TableCell>
          <TableCell>{getTotalScore(entries)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default ScoreCardBody;
