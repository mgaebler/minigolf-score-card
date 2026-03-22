import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useDispatch } from "react-redux";
import { changeRoute } from "../../store/actions/navigationActions";
import { StartScreen } from "../StartScreen";

export function GameMenu() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const dispatch = useDispatch();

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget);
  }

  function handleClose() {
    setAnchorEl(null);
  }

  function leaveGame() {
    handleClose();
    dispatch(changeRoute(StartScreen.route));
  }

  return (
    <>
      <IconButton
        aria-controls="game-menu"
        aria-haspopup="true"
        onClick={handleClick}
        sx={{ color: "text.secondary" }}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="game-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={leaveGame}>Leave current game</MenuItem>
      </Menu>
    </>
  );
}
