import React from "react";
import { images } from "../../constants";
import "./Chef.css";

const Chef = () => (
  <div className="res__chef section__padding">
    <div className="res__chef-image">
      <img src={images.chef} alt="chef" />
    </div>
    <div className="res__chef-content">
      <h2 className="res__chef-content-head">Chef’s Word</h2>
      <img src={images.spoon} alt="spoon" />
      <h1 className="res__chef-content-title headtext__cormorant">
        What we believe in
      </h1>
      <div className="res__chef-content-des">
        <img src={images.quote} alt="quote" />
        <p className="p__opensans">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit auctor sit .
        </p>
      </div>
      <p className="p__opensans">
        auctor sit iaculis in arcu. Vulputate nulla lobortis mauris eget sit.
        Nulla scelerisque scelerisque congue ac consequat, aliquam molestie
        lectus eu. Congue iaculis integer curabitur semper sit nunc.
      </p>
      <div className="res__chef-content-kevin">
        <h1>Kevin Luo</h1>
        <p>Chef & Founder</p>
      </div>
      <div className="res__chef-content-image">
        <img src={images.sign} alt="sign" />
      </div>
    </div>
  </div>
);

export default Chef;
