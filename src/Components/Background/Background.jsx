import "./Background.css";
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";
import vedio1 from "../../assets/video1.mp4";

function Background({ playStatus, heroCount }) {
  if (playStatus) {
    return (
      <video
        className="background fade-in"
        autoPlay
        muted
        loop
        src={vedio1}
        type="vedio/mp4"
      />
    );
  } else if (heroCount === 0) {
    return <img src={image1} className="background fade-in" />;
  } else if (heroCount === 1) {
    return <img src={image2} className="background fade-in" />;
  } else if (heroCount === 2) {
    return <img src={image3} className="background fade-in" />;
  }
}
export default Background;
