import React from "react";
import { ScoreCardEntry } from "../models/ScoreCardEntry";

interface Methods {
  onChange: (data: ScoreCardEntry) => void;
}

type Props = ScoreCardEntry & Methods;

const TableRow = ({ id, name, par, score, onChange }: Props) => {
  const updateRow = (e: any) => {
    onChange({ id, name, par, score: Number(e.target.value) });
  };
  return (
    <tr onClick={() => console.log(name)}>
      <td>{name}</td>
      <td>{par}</td>
      <td>
        <input type="text" value={score} onChange={updateRow} />
      </td>
    </tr>
  );
};

export default TableRow;
