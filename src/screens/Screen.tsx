import React from "react";
import { Fade, Theme } from "@material-ui/core";
import { useTheme } from "@material-ui/styles";

interface Props {
  children: React.ReactNode[] | React.ReactNode;
  active: boolean;
}

export const Screen = (props: Props) => {
  const { children, active } = props;
  const theme = useTheme<Theme>();
  const transitionDuration = {
    enter: theme.transitions.duration.enteringScreen,
    exit: theme.transitions.duration.leavingScreen
  };
  return (
    <Fade timeout={transitionDuration} in={active}>
      <div className="screen" style={{ zIndex: active ? 1 : 0 }}>
        {active && children}
      </div>
    </Fade>
  );
};
