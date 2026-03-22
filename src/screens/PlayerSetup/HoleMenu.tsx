import React from "react";
import Menu from "@mui/material/Menu";
import Button from "@mui/material/Button";

interface HoleMenuInterface {
  value: number;
  onChange: (value: number) => void;
}

export const HoleMenu = ({ value, onChange }: HoleMenuInterface) => {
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
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(
          (val) => {
            return (
              <span key={val}>
                {val !== 1 && val % 4 === 1 && <br />}
                <Button
                  onClick={() => {
                    onChange(val);
                    handleClose();
                  }}
                >
                  {val}
                </Button>
              </span>
            );
          },
        )}
      </Menu>
    </div>
  );
};
