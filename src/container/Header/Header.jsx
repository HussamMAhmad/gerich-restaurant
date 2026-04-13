import React from "react";
import images from "../../constants/images";
import SubHeading from "../../components/SubHeading/SubHeading";
import "./Header.css";

const Header = () => (
  <div className="res__header section__padding" id="home">
    <div className="res__header-content">
      <p className="res__header-content-head">Chase the new Flavour</p>
      <SubHeading
        title={"The Key To Fine Dining"}
        text={
          "Sit tellus lobortis sed senectus vivamus molestie. Condimentum volutpat morbi facilisis quam scelerisque sapien. Et, penatibus aliquam amet tellus"
        }
        tbtn={"Explore Menu"}
      />
    </div>
    <div className="res__header-image">
      <img src={images.welcome} alt="Welcom" />
    </div>
  </div>
);

export default Header;
