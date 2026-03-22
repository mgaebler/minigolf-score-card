import React from "react";
import Box from "@mui/material/Box";

export const FixedBottomContainer: React.FC<{
  children?: React.ReactNode;
}> = ({ children }) => {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: (t) => ({
          xs: `calc(${t.spacing(2)} + env(safe-area-inset-bottom))`,
          sm: t.spacing(4),
        }),
        right: (t) => ({
          xs: t.spacing(2),
          sm: t.spacing(4),
        }),
      }}
    >
      {children}
    </Box>
  );
};
