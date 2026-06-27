import React from "react";
import accordionBoxArrow from "../assets/Path 2.svg";
import accordionBoxLine from "../assets/Rectangle.svg";
import styles from "./AccordionBoxItem.module.css";

export default function AccordionBoxItem({
  handleOnClick,
  accordionNum,
  activeAccordionNum,
  question,
  answer,
}) {
  let questionClassName =
    activeAccordionNum === accordionNum ? styles.questionOpened : "";
  return (
    <>
      <div className={styles.AccordionBoxItem}>
        <div className={`${styles.boxItemTop} ${activeAccordionNum === accordionNum ? styles.boxItemTopOpened : ""}`}>
          <p
            className={`${styles.question} ${questionClassName}`}
            onClick={() => {
              handleOnClick(accordionNum);
            }}
          >
            {question}
          </p>
          <img
            className={`${styles.ArrowQuestion} ${activeAccordionNum === accordionNum ? styles.ArrowQuestionOpened : ""}`}
            onClick={() => {
              handleOnClick(accordionNum);
            }}
            src={accordionBoxArrow}
            alt=""
          />
        </div>
        <div className={styles.answer}>
          {activeAccordionNum === accordionNum ? <p>{answer}</p> : null}
        </div>
        <img className = {`${styles.questionRectangle} ${activeAccordionNum === accordionNum ? styles.questionOpenedRectangle : ""}`} src={accordionBoxLine} alt="" />
      </div>
    </>
  );
}
