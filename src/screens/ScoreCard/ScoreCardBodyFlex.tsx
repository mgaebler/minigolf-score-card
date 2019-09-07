import React from "react";

import {
  ScoreCard,
  getTotalScore,
  updateEntries as updateEntry
} from "../../store/models/ScoreCard";
import { ScoreCardEntry } from "../../store/models/ScoreCardEntry";

import { Button, Grid } from "@material-ui/core";
import CheckIcon from "@material-ui/icons/CheckCircle";
import { grey, green } from "@material-ui/core/colors";
import { updateScoreCardEntries } from "../../store/actions/gameActions";
import { makeStyles } from "@material-ui/styles";
import { GridProps } from "@material-ui/core/Grid";
import { useDispatch } from "react-redux";
import { ScoreMenu } from "./ScoreMenu";

const useStyles = makeStyles((theme) => ({
  table: {
    display: "flex",
    flexDirection: "column",
    width: "100vw",
    height: "80vh"
  },
  tableHead: {
    flexBasis: 40,
    borderBottom: `thin solid ${grey[500]}`,
    marginTop: theme.spacing.unit * 2
  },
  tableBody: { flexBasis: "fit-content", overflowY: "scroll" },
  tableFooter: {
    flexBasis: 60,
    borderTop: `thin solid ${grey[500]}`,
    paddingTop: theme.spacing.unit * 2
  },
  tableRow: {
    borderBottom: `thin solid ${grey[200]}`,
    alignItems: "center"
  },
  item: {
    marginLeft: theme.spacing.unit * 2,
    marginRight: theme.spacing.unit * 2
  },
  scoreCol: { textAlign: "center" },
  colorValid: { color: green[500] },
  colorNeutral: { color: grey[500] }
}));

const GridItem = ({
  children,
  ...rest
}: React.PropsWithChildren<GridProps>) => {
  const styles = useStyles();
  return (
    <Grid item xs={4} {...rest}>
      <div className={styles.item}>{children}</div>
    </Grid>
  );
};

const ScoreCardBody = ({
  scoreCard,
  active
}: {
  scoreCard: ScoreCard;
  active: boolean;
}) => {
  const { entries } = scoreCard;
  const dispatch = useDispatch();
  const styles = useStyles();

  const handleInput = (data: ScoreCardEntry, inputValue: string) => {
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
  };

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

  const holeColWidth = 4;
  const scoreColWidth = 4;
  const validColWidth = 4;

  setTimeout(() => active && focusNextEntry(), 300);

  return (
    <div className={styles.table}>
      {/* head row */}
      <div className={styles.tableHead}>
        <Grid container>
          <GridItem xs={holeColWidth}>Hole</GridItem>
          <GridItem xs={scoreColWidth} className={styles.scoreCol}>
            Score
          </GridItem>
        </Grid>
      </div>
      {/* body row */}

      <div className={styles.tableBody}>
        {entries.map((entry, key) => (
          <Grid container key={entry.id} className={styles.tableRow}>
            {/* hole */}
            <GridItem xs={holeColWidth}>{entry.name}</GridItem>

            {/* score entry */}
            <GridItem xs={scoreColWidth} className={styles.scoreCol}>
              {/* <Input
                id={entry.id}
                type="number"
                value={entry.score || ""}
                onChange={(e) => handleInput(entry, e.target.value)}
              /> */}
              <ScoreMenu
                value={Number(entry.score) || 0}
                onChange={(value) => handleInput(entry, value.toString())}
              />
            </GridItem>

            {/* entry valid indicator */}
            <GridItem xs={validColWidth}>
              <Button onClick={() => handleAcceptClick(entry)}>
                <CheckIcon
                  className={
                    entryIsValid(entry)
                      ? styles.colorValid
                      : styles.colorNeutral
                  }
                />
              </Button>
            </GridItem>
          </Grid>
        ))}
      </div>

      <div className={styles.tableFooter}>
        {/* footer row */}
        <Grid container>
          <GridItem xs={holeColWidth}>Total:</GridItem>
          <GridItem xs={scoreColWidth} className={styles.scoreCol}>
            {getTotalScore(entries)}
          </GridItem>
        </Grid>
      </div>
    </div>
  );
};

export default ScoreCardBody;
