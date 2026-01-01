import React from "react";
import logo1 from "/media/logo/logo black.png";

export interface props {
  className?: any;
}
const Logo: React.FC<props> = ({ className }) => {
  return (
    <>
      <img
        alt="Logo"
        src={logo1}
        className={`theme-light-show  ${
          className ? className : "h-sm-90px h-80px"
        } `}
      />
      <img
        alt="Logo"
        src={logo1}
        className={`theme-dark-show ${
          className ? className : "h-sm-90px h-80px"
        }`}
      />
    </>
  );
};

export default Logo;
