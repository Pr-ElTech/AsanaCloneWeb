import React from "react";
import "../CSS/Button.css";

const Button = ({ list, styles = {}, className, cBtnTex }) => {
  return (
    <button
      style={{ backgroundColor: styles?.backgroundColor, color: styles?.color }}
      className={className}
    >
      {list || cBtnTex}
    </button>
  );
};

export default Button;
