import * as React from "react";
export const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span style={{ padding: "2px 6px", borderRadius: 8, border: "1px solid #ddd" }}>{children}</span>
);