import React from "react";
import "../CSS/Header.css";
import logo from "../assets/imageasan.svg";
import { CiGlobe } from "react-icons/ci";
import Button from "./Button";
import { RiArrowDropDownLine } from "react-icons/ri";

const Header = ({ rightL, styling }) => {
  const leftL = ["Product", "Solutions", "Learning & support", "Pricing"];

  return (
    <header>
      <div className="rightSide">
        <div className="logo">
          <img src={logo} alt="ansana" />
        </div>
        <ul>
          {leftL.map((item, index) => (
            <li key={index}>
              {item}
              <RiArrowDropDownLine />
            </li>
          ))}
        </ul>
      </div>
      <div className="leftSide">
        <CiGlobe className="globe" />
        <Button list={rightL[0]} styles={styling} className="Btn1" />
        <Button list={rightL[1]} styles={styling} className="Btn2" />
        <Button list={rightL[2]} />
      </div>
    </header>
  );
};

export default Header;
