import { Button, Grid } from "@mui/material";
import type { GridProps } from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/CheckCircle";
import { grey, green } from "@mui/material/colors";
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
  width: "100vw",
  height: "80vh",
});

const TableHead = styled("div")(({ theme }) => ({
  flexBasis: 40,
  borderBottom: `thin solid ${grey[500]}`,
  marginTop: theme.spacing(2),
}));

const TableBody = styled("div")({
  flexBasis: "fit-content",
  overflowY: "scroll",
});

const TableFooter = styled("div")(({ theme }) => ({
  flexBasis: 60,
  borderTop: `thin solid ${grey[500]}`,
  paddingTop: theme.spacing(2),
}));

const TableRow = styled(Grid)({
  borderBottom: `thin solid ${grey[200]}`,
  alignItems: "center",
});

const Item = styled("div")(({ theme }) => ({
  marginLeft: theme.spacing(2),
  marginRight: theme.spacing(2),
}));

const GridItem = ({
  children,
  ...rest
}: React.PropsWithChildren<GridProps>) => {
  return (
    <Grid item xs={4} {...rest}>
      <Item>{children}</Item>
    </Grid>
  );
};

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

  const holeColWidth = 4;
  const scoreColWidth = 4;
  const validColWidth = 4;

  setTimeout(() => active && focusNextEntry(), 300);

  return (
    <Table>
      <TableHead>
        <Grid container>
          <GridItem xs={holeColWidth}>Hole</GridItem>
          <GridItem xs={scoreColWidth} sx={{ textAlign: "center" }}>
            Score
          </GridItem>
        </Grid>
      </TableHead>

      <TableBody>
        {entries.map((entry) => (
          <TableRow container key={entry.id}>
            <GridItem xs={holeColWidth}>{entry.name}</GridItem>

            <GridItem xs={scoreColWidth} sx={{ textAlign: "center" }}>
              <ScoreMenu
                value={Number(entry.score) || 0}
                onChange={(value) => handleInput(entry, value.toString())}
              />
            </GridItem>

            <GridItem xs={validColWidth}>
              <Button onClick={() => handleAcceptClick(entry)}>
                <CheckIcon
                  sx={{
                    color: entryIsValid(entry) ? green[500] : grey[500],
                  }}
                />
              </Button>
            </GridItem>
          </TableRow>
        ))}
      </TableBody>

      <TableFooter>
        <Grid container>
          <GridItem xs={holeColWidth}>Total:</GridItem>
          <GridItem xs={scoreColWidth} sx={{ textAlign: "center" }}>
            {getTotalScore(entries)}
          </GridItem>
        </Grid>
      </TableFooter>
    </Table>
  );
};

export default ScoreCardBody;
