import { useEffect, useState } from "react";

const images = [
  { alt: "sw1", src: "./assets/slideshow/sw1.png" },
  { alt: "sw2", src: "./assets/slideshow/sw2.png" },
  { alt: "sw3", src: "./assets/slideshow/sw3.png" },
  { alt: "sw4", src: "./assets/slideshow/sw4.png" },
  { alt: "sw5", src: "./assets/slideshow/sw5.png" },
  { alt: "sw6", src: "./assets/slideshow/sw6.png" },
];

const SlideShow = () => {
  const [photoNumber, setPhotoNumber] = useState(0);
  const [animate, setAnimate] = useState(false);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setPhotoNumber((prev) => (prev >= images.length - 1 ? 0 : prev + 1));

  //     setAnimate(true);

  //     setTimeout(() => {
  //       setAnimate(false);
  //     }, 1000);
  //   }, 7000);

  //   return () => clearInterval(interval);
  // }, [images]);

  return (
    // <img
    //   src={images[photoNumber].src}
    //   alt={images[photoNumber].alt}
    //   className={animate ? "rounded-[50px] slideShow" : "rounded-[50px] "}
    // />
    <img
      src={images[photoNumber].src}
      alt={images[photoNumber].alt}
      className="rounded-[70px] w-1/3"
    />
  );
};

export default SlideShow;
