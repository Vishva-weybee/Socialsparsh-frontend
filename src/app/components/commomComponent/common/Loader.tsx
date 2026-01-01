import React from "react";

interface LoaderProps {
  width?: number;
  fullScreen?: boolean;
  style?: React.CSSProperties;
}
import loader from "@assets/images/loading.gif";
const Loader: React.FC<LoaderProps> = (props) => {
  const widthConst = props?.width ? props?.width : 150;
  const height = widthConst * 0.6;
  return (
    <div
      style={{
        minHeight: props?.fullScreen === true ? `80vh` : "auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        ...props?.style,
      }}
    >
      <img src={loader} alt="Loading" height={height} width={widthConst} />
    </div>
  );
};

export default Loader;
