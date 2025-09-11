import React from "react";
import styles from "./styles.module.scss";

const HeroSection = () => {
  return (
    <div className={styles.MainContianer}>
      <div className={styles.LogoTextCon}>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            fill="none"
          >
            <path d="M0 0 H100 V100 H0 V0Z" />
            <path
              d="M35 20H55C60.5228 20 65 24.4772 65 30V70C65 75.5228 60.5228 80 55 80H35V20Z"
              fill="#121212"
            />
          </svg>
        </div>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            fill="none"
          >
            <rect width="100" height="100" />
            <circle cx="50" cy="26" r="14" fill="#121212" />
            <circle cx="50" cy="74" r="14" fill="#121212" />
            <rect x="50" y="60" width="50" height="9.2" fill="#121212" />
          </svg>
        </div>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            fill="none"
          >
            <rect
              x="100"
              y="100"
              width="100"
              height="100"
              transform="rotate(180 100 100)"
            />
            <circle
              cx="50"
              cy="74"
              r="14"
              transform="rotate(180 50 74)"
              fill="#121212"
            />
            <circle
              cx="50"
              cy="26"
              r="14"
              transform="rotate(180 50 26)"
              fill="#121212"
            />
            <rect
              x="50"
              y="40"
              width="50"
              height="9.2"
              transform="rotate(180 50 40)"
              fill="#121212"
            />
          </svg>
        </div>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            fill="none"
          >
            <path d="M100 0 H0 V100 H100V0Z" />
            <path
              d="M65 20H45C39.4772 20 35 24.4772 35 30V70C35 75.5228 39.4772 80 45 80H65V20Z"
              fill="#121212"
            />
          </svg>
        </div>
      </div>
      <div className={styles.CaptionCon}>
        <div>Agency Studio</div>
        <div>Strategy, Design, Performance</div>
      </div>
    </div>
  );
};

export default HeroSection;
