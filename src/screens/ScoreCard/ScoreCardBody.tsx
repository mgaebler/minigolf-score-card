import React, { useContext } from "react";

import {
  ScoreCard,
  getTotalScore,
  updateEntries as updateEntry
} from "../../store/models/ScoreCard";
import { ScoreCardEntry } from "../../store/models/ScoreCardEntry";

import {
  Table,
  TableHead,
  TableBody,
  TableFooter,
  TableCell,
  TableRow,
  Button,
  Grid,
  Input
} from "@material-ui/core";
import CheckIcon from "@material-ui/icons/CheckCircle";
import { grey, green } from "@material-ui/core/colors";
import {
  GameContext,
  updateScoreCardEntries
} from "../../store/actions/gameActions";

const ScoreCardBody = ({
  scoreCard,
  active
}: {
  scoreCard: ScoreCard;
  active: boolean;
}) => {
  const { entries } = scoreCard;
  const dispatch = useContext(GameContext);

  const handleInput = (data: ScoreCardEntry, inputValue: string) =>
    dispatch &&
    dispatch(
      updateScoreCardEntries({
        id: scoreCard.id,
        entries: updateEntry(entries, {
          id: data.id,
          name: data.name,
          par: data.par,
          score: Number(inputValue)
        })
      })
    );

  const handleAcceptClick = (entry: ScoreCardEntry) => {
    const inputElement = document.getElementById(entry.id) as HTMLInputElement;
    const value = inputElement ? inputElement.value : "0";
    handleInput(entry, value);
  };

  const entryIsValid = (entry: ScoreCardEntry): boolean => {
    // follow the base rules of mini-golf score must be between 1 and 7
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
    <Table padding="dense">
      <TableHead>
        <TableRow>
          <TableCell>Hole {active && "active"}</TableCell>
          {/* <TableCell>Par</TableCell> */}
          <TableCell colSpan={2}>Score</TableCell>
        </TableRow>
      </TableHead>
      <TableBody style={{ overflowY: "auto" }}>
        {entries.map((entry, key) => (
          <TableRow hover={true} key={entry.id}>
            <TableCell align="left" component="th" scope="row">
              {entry.name}
            </TableCell>
            {/* <TableCell>{entry.par}</TableCell> */}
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
                    color: entryIsValid(entry) ? green[500] : grey[500]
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
