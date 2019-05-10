import React from "react";

export default function ScrollView({ children }: { children: any }) {
  return (
    <div style={{ overflowY: "auto", overflowX: "hidden" }}>{children}</div>
  );
}
