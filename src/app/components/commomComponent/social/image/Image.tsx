import { FC } from "react";
import { replaceImage } from "../../../../helpers/helperFunction";

type props = {
  path: any;
  errorPath: any;
  className?: any;
};

const Image: FC<props> = ({ path, errorPath, className }) => {
  return (
    <img
      src={path ? path : "/media/svg/files/blank-image.svg"}
      alt="yourimage"
      className={className ? className : "fit-image-edit border"}
      // onError={(event: any) => {
      //   event.target.src = errorPath;
      //   event.onerror = null;
      // }}
      onError={(err: any) => replaceImage(err)}
    />
  );
};

export default Image;
