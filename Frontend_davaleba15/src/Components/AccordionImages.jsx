import React from "react";
import accordionImage1 from "../assets/mention_isometric 2.png";
import accordionImage2 from "../assets/Group 6.png";
import accordionImage3 from "../assets/Path Copy 2.svg";
import accordionImage4 from "../assets/Path Copy 3.svg";
import accordionImage5 from "../assets/Path Copy.png";
import accordionImageResponsive from "../assets/Group 4.svg";
import accordionShadowImageResp from "../assets/Path Copy.svg";
import styles from "./AccordionImages.module.css";

export default function AccordionImages() {
  const images = [
    {
      id: 2,
      src: accordionImage2,
      className: styles.AccordionImg2,
      alt: "AccordionImg2",
    },
    {
      id: 3,
      src: accordionImage3,
      className: styles.AccordionImg3,
      alt: "AccordionImg3",
    },
    {
      id: 4,
      src: accordionImage4,
      className: styles.AccordionImg4,
      alt: "AccordionImg4",
    },
    {
      id: 5,
      src: accordionImage5,
      className: styles.AccordionImg5,
      alt: "AccordionImg5",
    },
    {
      id: 6,
      src: accordionImageResponsive,
      className: styles.AccordionImgResp,
      alt: "accordionImageResponsive",
    },
    {
      id: 7,
      src: accordionShadowImageResp,
      className: styles.AccordionImgShadowResp,
      alt: "accordionShadowImageResp",
    },
  ];
  return (
    <>
      <div className={styles.AccordionImagesContainer}>
        <div className={styles.AccordionImgClippingContainer}>
          <img
            className={styles.AccordionImg}
            src={accordionImage1}
            alt="AccordionImg1"
          />
        </div>

        {images.map((image) => (
          <img
            key={image.id}
            className={image.className}
            src={image.src}
            alt={image.alt}
          />
        ))}
      </div>
    </>
  );
}
