"use client";
import MenuIcon from "@/components/MenuIcon/MenuIcon";
import styles from "./styles.module.scss";
import React, { useEffect, useRef, useState } from "react";
import LogoIcon from "@/components/LogoIcon/LogoIcon";
import { NavLinks, SocialLinks } from "@/dummydata";
import useStore from "@/hooks/useStore";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const NavMenu = () => {
  const hasMounted = useRef(false);
  const mainRef = useRef();
  const subRef = useRef();
  const NavLinkRefs = useRef([]);
  const [height, setHeight] = useState(null);
  const [isDesktop, setIsDesktop] = useState(null);
  const { hamburgerClick, currentPage, changeCurrentPage } = useStore();

  useGSAP(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "power1.in" } });
    if (!hamburgerClick) {
      tl.to(NavLinkRefs.current, {
        yPercent: 0,
        stagger: 0.02,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
        duration: 0.9,
      })
        .to(
          subRef.current,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 0.7,
          },
          "-=0.7"
        )
        .to(
          mainRef.current,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 0.7,
          },
          "-=0.6"
        );
    } else {
      tl.to(mainRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.7,
      })
        .to(
          subRef.current,
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.7,
          },
          "-=0.6"
        )
        .to(
          NavLinkRefs.current,
          {
            yPercent: 200,
            stagger: 0.06,
            ease: "cubic-bezier(0.76, 0, 0.24, 1)",
            duration: 0.9,
          },
          "-=0.5"
        );
    }
  }, [hamburgerClick]);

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

  return (
    <>
      <MenuIcon />
      <LogoIcon />
      <div
        ref={mainRef}
        style={{
          height: isDesktop ? undefined : height,
        }}
        className={styles.MainContainer}
      >
        <div
          style={{
            paddingBottom: isDesktop
              ? ""
              : "calc(2 * clamp(18px, 5vw, 30px) + calc(clamp(18px, 7vw, 24px) * 1.5))",
          }}
          ref={subRef}
          className={styles.SubContainer}
        >
          {/* Navigation Links Container */}
          <div className={styles.NavLinksCon}>
            {NavLinks.map((link, index) => (
              <div key={index}>
                <a
                  ref={(el) => (NavLinkRefs.current[index] = el)}
                  onClick={() => changeCurrentPage(link)}
                  style={{ opacity: currentPage === link && 1 }}
                >
                  {link}
                </a>
              </div>
            ))}
          </div>

          {/* Footer Links Container */}
          <div className={styles.FooterLinksCon}>
            {SocialLinks.map((link, index) => (
              <a href="#" key={index} className={styles.FooterLink}>
                <span>{link}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default NavMenu;
