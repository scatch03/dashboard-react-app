import React from "react";

export default function Button({ variant = "primary", children, ...rest }) {
  return (
    <button className={`ui-button ${variant}`} {...rest}>
      {children}
    </button>
  );
}
