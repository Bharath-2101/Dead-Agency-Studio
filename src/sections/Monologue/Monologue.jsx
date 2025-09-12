import React, { useRef } from "react";
import styles from "./styles.module.scss";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";

const Monologue = () => {
  const monologueRef = useRef();
  const mainRef = useRef();
  useGSAP(() => {
    const words = new SplitText(monologueRef.current, {
      type: "words lines",
      mask: "words",
      wordsClass: "words",
      onSplit: (self) => {
        gsap.from(self.words, {
          yPercent: 100,
          stagger: 0.01,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      },
    });
  }, []);

  return (
    <div ref={mainRef} className={styles.MainContainer}>
      <div className={styles.Badge}>
        <img src="/badges/Skull.svg" alt="Skull Img" />
      </div>
      <div ref={monologueRef} className={styles.MonologueCon}>
        Design on the web isn't static anymore. Today's brands need energy,
        personality and meaning. We bring together strategy, design and
        storytelling to build digital experiences that grab attention, move fast
        and make people feel.
      </div>
    </div>
  );
};

export default Monologue;
