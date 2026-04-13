import React from "react";
import { SubHeading } from "../../components";
import "./Footer.css";
import { images } from "../../constants";
import { TiSocialFacebook } from "react-icons/ti";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXFill } from "react-icons/ri";

const Footer = () => (
  <div className="res__footer app__bg section__padding" id="contact">
    <div className="res__footer-header">
      <p className="p__cormorant">Newsletter</p>
      <SubHeading
        title={"Subscribe to Our Newsletter"}
        text={"And never miss latest Updates!"}
      />
      <div className="res__footer-header-form">
        <input type="email" className="res__footer-header-form-text" placeholder="Email Address"/>
        <input type="submit" value="Submit" className="custom__button" />
      </div>
    </div>
    <div className="res__footer-des">
      <div className="res__footer-des-boxone box">
        <h1 className="p__cormorant">Contact Us</h1>
        <p className="p__opensans date">9 W 53rd St, New York, NY 10019, USA</p>
        <div className="res__footer-des-box-number">
          <p className="p__opensans">+1 212-344-1230</p>
          <p className="p__opensans">+1 212-555-1230</p>
        </div>
      </div>
      <div className="res__footer-des-boxtwo box">
        <h1 className="headtext__cormorant">Gerícht</h1>
        <p className="p__opensans">
          "The best way to find yourself is to lose yourself in the service of
          others.”
        </p>
        <img src={images.spoon} alt="spoon" />
        <div className="res__footer-des-icons">
          <RiTwitterXFill />
          <IoLogoInstagram />
          <TiSocialFacebook />
        </div>
      </div>
      <div className="res__footer-des-boxthree box">
        <h1 className="p__cormorant">Working Hours</h1>
        <p className="p__opensans">Monday-Friday: 08:00 am -12:00 am</p>
        <p className="p__opensans">Saturday-Sunday: 07:00am -11:00 pm</p>
      </div>
    </div>
    <div className="res__footer-rights">
      <p className="p__opensans">2021 Gerícht. All Rights reserved.</p>
    </div>
  </div>
);

export default Footer;
