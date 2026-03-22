import React from "react";
import Box from "@mui/material/Box";

export const FixedBottomContainer: React.FC<{
  children?: React.ReactNode;
}> = ({ children }) => {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: (t) => t.spacing(4),
        right: (t) => t.spacing(4),
      }}
    >
      {children}
    </Box>
  );
};
