import React from "react";
import styles from "./AccordionCard.module.css";
import AccordionImages from "./AccordionImages";
import AccordionTitle from "./AccordionTitle";
import AccordionBox from "./AccordionBox";

export default function AccordionCard() {
  return (
    <>
      <main className={styles.AccordionCard}>
        <AccordionImages />
        <div className={styles.AccordionCardRight}>
          <AccordionTitle />
          <AccordionBox />
        </div>
      </main>
    </>
  );
}
