import React from "react";
import Button from "./Button";
import "../CSS/Collaboration.css";

const CollaborationHAi = () => {
  const collaboration = [""];
  const buttonText = ["Marketing", "Operations", "IT", "Leadership"];
  return (
    <article className="ColBoard">
      <h1>The platform for human + AI collaboration</h1>
      <div>
        {buttonText.map((item, index) => (
          <Button className="Cbtn" key={index} cBtnTex={item} />
        ))}
        <div>
          <img
            src="https://assets.asana.biz/transform/a06e7cef-41f6-4474-b06e-ae0e43501edb/homepage_ai_update?io=transform:fill,width:960&format=webp"
            alt=""
          />
          <ul>
            <h1>Maximize campaign ROI</h1>
            <li>Streamline campaign management</li>
            <li>Streamline campaign management</li>
            <li>Streamline campaign management</li>
            <li>Streamline campaign management</li>
            <Button />
          </ul>
        </div>
      </div>
    </article>
  );
};

export default CollaborationHAi;
