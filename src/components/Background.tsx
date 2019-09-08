import React from "react";

// import bg1 from "../assets/images/raw/blur-field-texture/ODRAX20.jpg";
// import bg2 from "../assets/images/raw/elegant-green-geometric-polygon-background/13146.jpg";
import bg3 from "../assets/images/raw/green-texture/ODRABY0.jpg";

export const Background = ({ children }: { children: any }) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `url(${bg3})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {children}
    </div>
  );
};
