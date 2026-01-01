import { Outlet, useLocation } from "react-router-dom";
import { useScreenWidth } from "../../../helpers/helperFunction";
import ProfileHeaderSubComp from "./ProfileHeaderSubComp";

const ProfileHeaderComponent = () => {
  const location = useLocation();
  const screenWidth = useScreenWidth();

  return (
    <div className="container-xxl">
      {location.pathname.includes("admin") ? (
        <ProfileHeaderSubComp />
      ) : (
        <>{screenWidth > 768 && <ProfileHeaderSubComp />}</>
      )}
      <Outlet />
    </div>
  );
};

export default ProfileHeaderComponent;
