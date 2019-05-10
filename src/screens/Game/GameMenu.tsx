import React from "react";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { Fab } from "@material-ui/core";
import MoreVertIcon from "@material-ui/icons/MoreVert";
import { makeStyles } from "@material-ui/styles";
import { useDispatch } from "react-redux";
import { changeRoute } from "../../store/actions/navigationActions";
import { StartScreen } from "../StartScreen";
import clsx from "clsx";

const useStyles = makeStyles((theme) => ({
  menuContainer: { display: "inline-block" }
}));

export function GameMenu(props: any) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const styles = useStyles();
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
    <div className={clsx(styles.menuContainer, props.className)}>
      <Fab
        aria-controls="simple-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVertIcon aria-label="menu" />
      </Fab>
      <Menu
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center"
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "center"
        }}
      >
        <MenuItem onClick={leaveGame}>Leave current game</MenuItem>
      </Menu>
    </div>
  );
}
