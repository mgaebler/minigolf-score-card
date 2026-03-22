import React from "react";
import Fade from "@mui/material/Fade";
import { useTheme } from "@mui/material/styles";

interface Props {
  children: React.ReactNode;
  active: boolean;
}

export const Screen = ({ children, active }: Props) => {
  const theme = useTheme();
  const transitionDuration = {
    enter: theme.transitions.duration.enteringScreen,
    exit: theme.transitions.duration.leavingScreen,
  };
  return (
    <Fade timeout={transitionDuration} in={active}>
      <div className="screen" style={{ zIndex: active ? 1 : 0 }}>
        {active && children}
      </div>
    </Fade>
  );
};
