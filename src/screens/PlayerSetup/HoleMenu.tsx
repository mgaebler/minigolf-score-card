import React from "react";

import Menu from "@material-ui/core/Menu";
import { Button } from "@material-ui/core";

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
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(
          (value) => {
            return (
              <span key={value}>
                {/* break on a rest of 1 but not at 1 to prevent break at the first line */}
                {value !== 1 && value % 4 === 1 && <br />}
                <Button
                  onClick={() => {
                    onChange(value);
                    handleClose();
                  }}
                  key={value}
                >
                  {value}
                </Button>
              </span>
            );
          }
        )}
      </Menu>
    </div>
  );
};
