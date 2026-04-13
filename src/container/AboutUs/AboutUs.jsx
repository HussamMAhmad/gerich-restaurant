import React from "react";
import { SubHeading } from "../../components";
import images from "../../constants/images";
import "./AboutUs.css";

const AboutUs = () => (
  <>
    <div className="res__about-top app__bg" id="about">
      <div className="res__about-g">
        <img src={images.G} alt="G" />
      </div>
      <div className="res__about section__padding">
        <div className="res__about-content one">
          <SubHeading
            title={"About Us"}
            text={
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias eos veniam suscipit, harum officiis quaerat est nulla, asperiores deleniti nisi, ipsum omnis voluptatum corporis exercitationem consequuntur assumenda optio. Beatae, provident."
            }
            tbtn={"Know More"}
          />
        </div>
        <div className="res__about-image">
          <img src={images.knife} alt="knife" />
        </div>
        <div className="res__about-content two">
          <SubHeading
            title={"Our History"}
            text={
              "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis, vel pariatur? Sed impedit laudantium deleniti vel omnis dolorem sequi commodi vitae corporis, dolor autem eveniet expedita deserunt facilis, nisi fuga?"
            }
            tbtn={"Know More"}
          />
        </div>
      </div>
    </div>
  </>
);

export default AboutUs;
