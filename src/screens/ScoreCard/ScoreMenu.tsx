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
    <div>
      <Fab
        aria-controls="simple-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        {value}
      </Fab>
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
        {[1, 2, 3, 4, 5, 6, 7].map((value) => (
          <Button
            onClick={() => {
              onChange(value);
              handleClose();
            }}
            key={value}
          >
            {value}
          </Button>
        ))}
      </Menu>
    </div>
  );
};
