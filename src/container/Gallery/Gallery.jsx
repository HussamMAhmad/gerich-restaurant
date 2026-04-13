import React, { useRef } from "react";
import { images } from "../../constants";
import { SubHeading } from "../../components";
import "./Gallery.css";
import { BsArrowLeft, BsInstagram, BsArrowRight } from "react-icons/bs";

const MyCollection = [
  images.gallery01,
  images.gallery02,
  images.gallery03,
  images.gallery04,
];

const Gallery = () => {
  const scrollRef = useRef(null);
  function scroll(direction) {
    console.log(scrollRef)
    const { current } = scrollRef;
    if (direction === "left") {
      current.scrollLeft -= 300;
      console.log(current.scrollLeft);
    } else {
      current.scrollLeft += 300;
    }
  }
  return (
    <div className="res__gallery section__padding">
      <div className="res__gallery-content">
        <p className="p__cormorant">Instagram</p>
        <SubHeading
          tbtn={"View More"}
          title={"Photo Gallery"}
          text={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mu."
          }
        />
      </div>
      <div className="res__gallery-slider">
        <div className="res__gallery-slider-images" ref={scrollRef}>
          {MyCollection.map((el, index) => {
            return (
              <div
                className="res__gallery-slider-card"
                key={index}
              >
                <img src={el} alt="gallery" />
                <BsInstagram className="res__gallery-slider-card-icon" />
              </div>
            );
          })}
        </div>
        <div className="arrow">
          <BsArrowLeft className=" arrow-icon" onClick={() => scroll("left")} />
          <BsArrowRight
            className=" arrow-icon"
            onClick={() => scroll("right")}
          />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
