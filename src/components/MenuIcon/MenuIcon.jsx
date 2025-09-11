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
      <div>MENU</div>
      <div>CLOSE</div>
    </div>
  );
};

export default MenuIcon;
