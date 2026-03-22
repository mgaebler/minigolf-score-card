import React from "react";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";

const Root = styled("div")({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
});

const Main = styled("main")(({ theme }) => ({
  width: "auto",
  display: "block",
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  [theme.breakpoints.up(448)]: {
    width: 400,
    marginLeft: "auto",
    marginRight: "auto",
  },
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  minHeight: "50vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: `${theme.spacing(2)} ${theme.spacing(2)} ${theme.spacing(2)}`,
  [theme.breakpoints.up(448)]: {
    padding: `${theme.spacing(2)} ${theme.spacing(3)} ${theme.spacing(3)}`,
  },
}));

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Root>
      <Main>
        <StyledPaper>{children}</StyledPaper>
      </Main>
    </Root>
  );
}
