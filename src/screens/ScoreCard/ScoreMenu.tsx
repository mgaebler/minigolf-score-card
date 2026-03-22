import React from "react";
import Menu from "@mui/material/Menu";
import Button from "@mui/material/Button";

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
        anchorOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
      >
        {[1, 2, 3, 4, 5, 6, 7, 0].map((val) => {
          const isDeleteField = (v: number) => v === 0;
          return (
            <span key={val}>
              <Button
                onClick={() => {
                  onChange(val);
                  handleClose();
                }}
              >
                {isDeleteField(val) ? "x" : val}
              </Button>
              {val === 4 && <br />}
            </span>
          );
        })}
      </Menu>
    </div>
  );
};
