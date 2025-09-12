"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./styles.module.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";
import ArrowSVG from "@/components/SVGComponents/ArrowSVG";
import RoundUpSVG from "@/components/SVGComponents/RoundUpSVG";
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const DescriptionSection = () => {
  const mainRef = useRef(null);
  const ScrollRef = useRef(null);
  const [height, setHeight] = useState(null);
  const [isDesktop, setIsDesktop] = useState(null);
  const roundRef = useRef();
  const arrowRef = useRef([]);

  useEffect(() => {
    function handleResize() {
      if (typeof window !== "undefined") {
        setIsDesktop(window.innerWidth > 900);
      }
    }
    setIsDesktop(window.innerWidth > 900);
    setHeight(
      window.innerHeight +
        ((window.screen.height - window.innerHeight) * 62) / 100
    );

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(() => {
    if (!mainRef.current || !ScrollRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainRef.current,
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: true,
      },
    });

    tl.to(
      ScrollRef.current,
      {
        xPercent: -115,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      0
    );
    tl.from(
      roundRef.current,
      {
        drawSVG: 0,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      0
    );
    tl.from(
      arrowRef.current[0],
      {
        drawSVG: 0,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      "-=0.25"
    );
    tl.from(
      arrowRef.current[1],
      {
        drawSVG: 0,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      "-=0.2"
    );
  }, [mainRef, ScrollRef]);

  return (
    <div
      ref={mainRef}
      style={{ height: isDesktop ? "" : height + "px" }}
      className={styles.MainContainer}
    >
      {/* Scroll Title Text */}
      <div ref={ScrollRef} className={styles.ScrollContainer}>
        Our Agency wanna be in the place where our partners
      </div>

      {/* Normal Static Text */}
      <div className={styles.StaticContainer}>
        <div className={styles.StaticTextCon}>
          Standing top in the race of their sector on branding levels which the
          people approaches them in a more trusted and admirable way.
          <div className={styles.CurlArrowCon}>
            {/* Arrow */}
            <ArrowSVG arrowRef={arrowRef} />
          </div>
          <div className={styles.RoundUpCon}>
            {/* Round Up for Word */}
            <RoundUpSVG styles={styles} roundRef={roundRef} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DescriptionSection;
