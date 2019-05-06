import React, { useState } from "react";
import TableRow from "../../components/TableRow";
import { ScoreCardEntry } from "../../models/ScoreCardEntry";
import { ScoreCard } from "../../models/ScoreCard";

const ScoreCardBody = ({ scoreCard }: { scoreCard: ScoreCard }) => {
  const [, setEntries] = useState(scoreCard.entries);
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Hole</th>
            <th>Par</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {scoreCard.entries.map((data) => (
            <TableRow
              id={data.id}
              key={data.id}
              name={data.name}
              par={data.par}
              score={data.score}
              onChange={(data: ScoreCardEntry) =>
                setEntries(scoreCard.updateEntries(data))
              }
            />
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2}>total:</td>
            <td>{scoreCard.getTotalScore()}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ScoreCardBody;
