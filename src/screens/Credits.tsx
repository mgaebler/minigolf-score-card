import React from "react";
import { Button, Typography, Grid } from "@material-ui/core";

import MenuLayout from "../layouts/MenuLayout";
import { changeRoute } from "../store/actions/navigationActions";
import { StartScreen } from "./StartScreen";

import { useDispatch } from "react-redux";
import medal from "../assets/icons/svg/004-medal.svg";

const Credits = () => {
  const dispatch = useDispatch();
  const backToMenu = () => dispatch(changeRoute(StartScreen.route));

  return (
    <MenuLayout>
      <Grid container direction="column" alignItems="center" spacing={16}>
        <Grid item>
          <Typography variant="h1" style={{ paddingTop: 24 }}>
            <img src={medal} width={80} height={80} alt="medal" />
          </Typography>
        </Grid>

        <Grid item>
          <Typography variant="h4">Credits</Typography>
        </Grid>

        <Grid
          item
          style={{
            width: "100%",
            height: "50vh",
            overflowY: "auto",
            textAlign: "center"
          }}
        >
          <Typography variant="h5">Programming and Concept</Typography>
          <Typography>
            <a href="https://twitter.com/ntzknecht">Marian Gaebler</a>, Verena
            Töpper
          </Typography>
          <br />
          <Typography variant="h5">Icons made by</Typography>
          <Typography>
            <a href="https://www.freepik.com/home">Freepik</a> from{" "}
            <a href="http://www.flaticon.com">www.flaticon.com</a>
          </Typography>
          <br />
          <Typography variant="h5">Images by</Typography>
          <Typography>
            <a href="http://www.freepik.com">Bedneyimages / Freepik</a>
          </Typography>
        </Grid>

        <Grid item style={{ width: "100%" }}>
          <Button
            style={{ width: "100%" }}
            size="large"
            variant="contained"
            color="primary"
            onClick={backToMenu}
          >
            Back to Menu
          </Button>
        </Grid>
      </Grid>
    </MenuLayout>
  );
};

Credits.route = "credits";

export { Credits };
