import React from "react";
import images from "../../constants/images";
import "./SubHeading.css";

const SubHeading = ({ title, text, tbtn }) => (
  <div className="res__subheading">
    <div className="res__subheading-content">
      <img src={images.spoon} alt="spoon" className="spoon__img" />
      <h1 className="headtext__cormorant">{title}</h1>
    </div>
    <p className="p__opensans">{text}</p>
    <button>{tbtn}</button>
  </div>
);

export default SubHeading;
