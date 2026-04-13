import React from "react";
import { images } from "../../constants";
import { SubHeading } from "../../components";
import './FindUs.css' ; 
const FindUs = () => (
  <div className="res__findus app__bg section__padding">
    <div className="res__findus-content">
      <p className="p__cormorant">Contact</p>
      <SubHeading
        title={"Find Us"}
        text={"Lane Ends Bungalow, Whatcroft Hall Lane, Rudheath, CW9 7SG"}
      />
      <h1 className="p__cormorant title">Opening Hours</h1>
      <p className="p__opensans text">Mon - Fri: 10:00 am - 02:00 am</p>
      <p className="p__opensans text">Sat - Sun: 10:00 am - 03:00 am</p>
      <button className="custom__button">Visit Us</button>
    </div>
    <div className="res__findus-image">
      <img src={images.findus} alt="findus" />
    </div>
  </div>
);

export default FindUs;
