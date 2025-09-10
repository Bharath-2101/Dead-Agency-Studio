"use client";
import React, { useState } from "react";
import styles from "./styles.module.scss";
import useStore from "@/hooks/useStore";

const MenuIcon = () => {
  const { hamburgerClick, changeHamburgerClick } = useStore();
  return (
    <div
      onClick={changeHamburgerClick}
      className={`${styles.MainContainer} ${
        hamburgerClick ? styles.active : ""
      }`}
    >
      <div>Menu</div>
      <div>Close</div>
    </div>
  );
};

export default MenuIcon;
