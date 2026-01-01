/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { getAuth, getRole } from "../../auth";
import { postToReactNative } from "@src/app/helpers/helperFunction";

const AuthLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("role", "User");
    const root = document.getElementById("root");

    if (root) {
      root.style.height = "100%";
    }
  }, []);

  useEffect(() => {
    postToReactNative({
      isLast: location.pathname === "/auth/login",
      token: getAuth(),
      role : getRole(),
    });
  }, [location.pathname]);

  return (
    <div className="d-flex flex-column flex-lg-row flex-column-fluid h-100 bg-white">
      {/* <div className="d-flex flex-column flex-lg-row-fluid order-2 order-lg-1">
        <div className="d-flex flex-column flex-lg-row-fluid ">
          <div className="p-md-14 p-8"> */}
      {/* <Logo /> */}
      <Outlet />
      {/* </div>
        </div>
      </div> */}
    </div>
  );
};

export { AuthLayout };
export default AuthLayout;
