import React from "react";
import "../CSS/Intro.css";
import Button from "./Button";
import gifr from "../assets/gif1.gif";

const IntroPage = ({ rightL, styling }) => {
  const images = [
    "https://assets.asana.biz/transform/94a2af9e-55e7-489b-bcd9-7f2836f5e45f/amazon?io=transform:fill,width:375&format=webp",
    "https://assets.asana.biz/transform/7aa89522-d837-49fc-ae5b-d8701de258fd/accenture?io=transform:fill,width:375&format=webp",
    "https://assets.asana.biz/transform/64c6de51-290f-40fa-808a-241c6bae8528/JJ?io=transform:fill,width:375&format=webp",
    "https://assets.asana.biz/transform/29c5cd4b-7a60-4557-8004-f78cbb8c5ffc/dell?io=transform:fill,width:375&format=webp",
    "https://assets.asana.biz/transform/8d9b2024-7c0b-463b-88c0-ee3107d4f5fe/merck?io=transform:fill,width:375&format=webp",
  ];
  return (
    <section className="intro">
      <div className="introText">
        <p className="firstText">
          Supercharge your teams <br /> with AI that gets work done
        </p>
        <p className="secText">
          Give your teams AI that understands their work, keeps projects moving,
          and gets better the more your teams use it.
        </p>
        <div className="BtnCon">
          <Button className="introBtn1" list={rightL[2]} />
          <Button list={rightL[0]} className="introBtn2" />
        </div>
      </div>
      <img className="gifCard" src={gifr} alt="" />

      <div className="cradbox">
        <p>
          85% of Fortune 100 <br />
          companies choose Asana¹
        </p>
        {images.map((item, index) => (
          <img key={index} className="cards" src={item} alt="" />
        ))}
      </div>
    </section>
  );
};

export default IntroPage;
