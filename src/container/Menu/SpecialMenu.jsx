import React from "react";
import { SubHeading } from "../../components";
import "./SpecialMenu.css";
import images from "../../constants/images";
import { data } from "../../constants";
import { MenuItem } from "../../components";

const SpecialMenu = () => (
  <div className="res__special section__padding" id="menu">
    <div className="res__special-content">
      <div className="res__special-content-head">
        <h1 className="res__special-content-head-title">
          Menu that fits you palatte
        </h1>
        <SubHeading title={"Today’s Special"} />
      </div>
      <div className="res__special-content-des">
        <div className="res__special-content-des-box">
          <p className="res__special-content-des-box-header">Wine & Beer</p>
          <div className="res__special-content-des-box-foods">
            {data.wines.map((el, index) => {
              return (
                <MenuItem
                  title={el.title}
                  tag={el.tags}
                  price={el.price}
                  key={el + index}
                />
              );
            })}
          </div>
        </div>
        <div className="res__special-content-image">
          <img src={images.menu} alt="menu" />
        </div>
        <div className="res__special-content-des-box">
          <p className="res__special-content-des-box-header">Cocktails</p>
          <div className="res__special-content-des-box-foods">
            {data.cocktails.map((el, index) => {
              return (
                <MenuItem
                  title={el.title}
                  tag={el.tags}
                  price={el.price}
                  key={el + index}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
    <button className="custom__button res__special-btn">View More</button>
  </div>
);

export default SpecialMenu;
