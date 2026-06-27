import React, { useState } from "react";
import { items } from "../items";
import AccordionBoxItem from "./AccordionBoxItem";
import styles from "./AccordionBox.module.css";

export default function AccordionBox() {
  const [activeAccordionNum, setActiveAccordionNum] = useState(2);

  function handleOnClick(accordionNum) {
    if (activeAccordionNum === accordionNum) {
      setActiveAccordionNum(null);
    } else {
      setActiveAccordionNum(accordionNum);
    }
  }
  return (
    <>
      <div className={styles.AccordionBox}>
        {items.map((item) => (
          <AccordionBoxItem
            key={item.id}
            handleOnClick={handleOnClick}
            accordionNum={item.id}
            activeAccordionNum={activeAccordionNum}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </>
  );
}
