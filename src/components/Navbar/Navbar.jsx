import React, { useState } from "react";
import images from "../../constants/images";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import "./Navbar.css";

const Menu = () => {
  return (
    <ul>
      <li>
        <a href="#home">Home</a>
      </li>
      <li>
        <a href="#about">About</a>
      </li>
      <li>
        <a href="#menu">Menu</a>
      </li>
      <li>
        <a href="#awards">Awards</a>
      </li>
      <li>
        <a href="#contact">Contact</a>
      </li>
    </ul>
  );
};

const Navbar = () => {
  const [show, setshow] = useState(false);
  return (
    <>
      <div className="res__navbar">
        <div className="res__navbar-logo">
          <img src={images.gericht} alt="gericht" />
        </div>
        <div className="res__navbar-menu">
          <Menu />
        </div>
        <div className="res__navbar-sign">
          <p className="res__navbar-sign_login">Log In / Registration</p>
          <p className="res__navbar-sign_book">Book Table</p>
        </div>
        <div className="res__navbar-menu_container">
          {show ? (
            <IoClose
            className="res__navbar-menu_container-close"
              size={27}
              onClick={() => {
                setshow(false);
              }}
            />
          ) : (
            <IoMenu
              size={27}
              onClick={() => {
                setshow(true);
              }}
            />
          )}
        </div>
      </div>
      {show && (
        <div className="res__navbar-menu_container-side slide-bottom">
          <Menu />
        </div>
      )}
    </>
  );
};
export default Navbar;
