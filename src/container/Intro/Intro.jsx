import React, { useRef, useState } from "react";
import "./Intro.css";
import { meal } from "../../constants/index";
import { BsPauseFill, BsPlayFill } from "react-icons/bs";

const Intro = () => {
  const [playvideo, setpalyvideo] = useState(false);
  const vidRef = useRef();
  function handleclick() {
    setpalyvideo(!playvideo);
    if (playvideo) {
      vidRef.current.pause();
    } else {
      vidRef.current.play();
    }
  }
  return (
    <div className="res__intro">
      <video
        src={meal}
        muted
        typeof="video/mp4"
        loop
        ref={vidRef}
      />
      <div className="res__intro-overlay">
        <div className="res__intro-overlay-circle" onClick={handleclick}>
          {playvideo ? (
            <BsPauseFill color="#fff" size={30} />
          ) : (
            <BsPlayFill color="#fff" size={30} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Intro;
