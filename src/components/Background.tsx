import React from "react";
import bgImage from "../assets/images/green.jpg";

export const Background = ({ children }: { children: any }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: `url(${bgImage})`,
      backgroundRepeat: "no-repeat",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}
  >
    {children}
  </div>
);
