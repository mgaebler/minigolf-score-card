import React from "react";
import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles((theme) => ({
  fixedBottom: {
    position: "fixed",
    bottom: theme.spacing.unit * 4,
    right: theme.spacing.unit * 4
  }
}));

export const FixedBottomContainer: React.FunctionComponent = ({ children }) => {
  const classes = useStyles();
  return <div className={classes.fixedBottom}>{children}</div>;
};
