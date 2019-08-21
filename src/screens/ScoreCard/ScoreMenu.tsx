import React from "react";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { Fab, Grid, Paper, Button } from "@material-ui/core";

interface ScoreMenuInterface {
  value: number;
  onChange: (value: number) => void;
}

export const ScoreMenu = ({ value, onChange }: ScoreMenuInterface) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  function handleClose() {
    setAnchorEl(null);
  }

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget);
  }

  return (
    <div style={{ margin: 8 }}>
      <Button variant="contained" aria-haspopup="true" onClick={handleClick}>
        {value}
      </Button>
      <Menu
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: "center",
          horizontal: "center"
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: "center"
        }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 0].map((value) => {
          const isDeleteField = (value: number) => value === 0;
          return (
            <span key={value}>
              <Button
                onClick={() => {
                  isDeleteField(value) ? onChange(value) : onChange(value);
                  handleClose();
                }}
                key={value}
              >
                {isDeleteField(value) ? "x" : value}
              </Button>
              {value === 4 && <br />}
            </span>
          );
        })}
      </Menu>
    </div>
  );
};
