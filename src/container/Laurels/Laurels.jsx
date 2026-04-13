import React from "react";
import { images, data } from "../../constants";
import "./Laurels.css";
import { SubHeading } from "../../components";

const Awards = ({title , image , text}) => (
    <div className='res__awards'>
    <div className='res__awards-image'>
      <img src={image} alt="" />
    </div>
    <div className='res__awards-des'>
      <h1>{title}</h1>
      <p className='p__opensans'>{text}</p>
    </div>
  </div>
)

const Laurels = () => (
  <div className="res__laurels section__padding" id="awards">
    <div className="res__laurels-logo">
      <img src={images.logo} alt="laurels" />
    </div>
    <div className="res__laurels-content">
      <div className="res__laurels-content-ourlaurels">
        <p className="p__cormorant">Awards & recognition</p>
        <SubHeading title={"Our Laurels"} text={""} />
        <div className="res__laurels-content-ourlaurels-des">
          {data.awards.map((el, index) => {
            return (
              <Awards
                title={el.title}
                text={el.subtitle}
                image={el.imgUrl}
                key={index}
              />
            );
          })}
        </div>
      </div>
      <div className="res__laurels-content-image">
        <img src={images.laurels} alt="" />
      </div>
    </div>
  </div>
);

export default Laurels;
