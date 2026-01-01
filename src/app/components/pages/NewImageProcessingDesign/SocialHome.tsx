import { Outlet } from "react-router-dom";
import SocialProfile from "./SocialProfile";

const ImageProcessingNewDesign = () => {
  return (
    <div className="app-container container-xxl">
      <SocialProfile />
      <Outlet />
    </div>
  );
};

export default ImageProcessingNewDesign;
