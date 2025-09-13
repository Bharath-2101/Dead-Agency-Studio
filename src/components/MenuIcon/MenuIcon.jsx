"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./styles.module.scss";
import useStore from "@/hooks/useStore";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

const MenuIcon = () => {
  const { hamburgerClick, changeHamburgerClick } = useStore();
  const [hide, setHide] = useState(false);
  const prevScroll = useRef(0);
  const menuRef = useRef();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const currentScroll = self.scroll();

        if (currentScroll < prevScroll.current) {
          setHide(false);
        } else if (currentScroll > prevScroll.current) {
          setHide(true);
        }
        prevScroll.current = currentScroll;
      },
    });

    return () => {
      trigger.kill();
    };
  }, [hide]);

  useEffect(() => {
    if (!hamburgerClick) {
      if (!hide) {
        gsap.to(menuRef.current, { xPercent: 0, duration: 0.5 });
      } else {
        gsap.to(menuRef.current, { xPercent: 200, duration: 0.5 });
      }
    }
  }, [hide]);

  return (
    <div
      ref={menuRef}
      onClick={changeHamburgerClick}
      className={`${styles.MainContainer} ${
        hamburgerClick ? styles.active : ""
      }`}
    >
      <div>MENU</div>
      <div>CLOSE</div>
    </div>
  );
};

export default MenuIcon;
