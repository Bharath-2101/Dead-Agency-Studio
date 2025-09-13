"use client";
import React, { useEffect, useState, useRef } from "react";
import styles from "./styles.module.scss";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const WorksSection = () => {
  const [isDesktop, setIsDesktop] = useState(undefined);
  const container = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 900);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const works = [
    { title: "Virtual World", color: "red", badge: "/badges/VirtualWorld.svg" },
    { title: "Space", color: "green", badge: "/badges/Space.svg" },
    { title: "Heth", color: "yellow", badge: "/badges/Heth.svg" },
    { title: "Blog Platform", color: "pink", badge: "/badges/Blog.svg" },
  ];

  useGSAP(
    () => {
      const Cards = document.querySelectorAll(".Cards");
      console.log(Cards.length);

      Cards.forEach((Card, index) => {
        console.log("Card", index, "height:", Card.offsetHeight);
        if (index <= Cards.length - 1) {
          ScrollTrigger.create({
            trigger: Card,
            start: `top ${25 * index}%`,
            endTrigger: Cards[Cards.length - 1],
            end: "top top",
            pin: true,
            pinSpacing: false,
          });
        }
      });
    },
    { scope: container }
  );
  const length = works.length;

  return (
    <>
      <div className="h-[25vh] px-[5vw] flex justify-between flex-row items-center ">
        <span className="text-[36px] text-[var(--color-primary)] font-[obviously]">
          WORKS
        </span>
        <span>See All</span>
      </div>
      <div ref={container} className={styles.MainContainer}>
        {works.map((work, index) => (
          <div
            key={index}
            style={{
              height:
                isDesktop === undefined
                  ? "100vh"
                  : isDesktop
                  ? `${100 * ((length - index) / length)}vh`
                  : "102vh",
              // background: work.color,
            }}
            className={`${styles.Card} Cards`}
          >
            <div className={styles.CardContentCon}>
              <div className={styles.CardTitleCon}>{work.title}</div>

              {/* icons */}
              <div>
                <img
                  // src="/badges/VirtualWorld.svg"
                  src={work.badge}
                  alt=""
                  className="h-[clamp(60px,18vw,100px)] aspect-square"
                  style={{
                    transform:
                      index % 2 == 0 ? "rotate(15deg)" : "rotate(-15deg)",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default WorksSection;
