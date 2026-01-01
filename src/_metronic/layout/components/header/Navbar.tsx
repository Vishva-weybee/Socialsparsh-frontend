import clsx from "clsx";
import { HeaderUserMenu } from "../../../partials";

import { connect } from "react-redux";
import { loginDetails } from "../../../../app/reducers/authReducer/Login/loginAction";
import { useScreenWidth } from "../../../../app/helpers/helperFunction";
import { useEffect, useState } from "react";
import { useAuth } from "../../../../app/components/auth";

const itemClass = "ms-1 ms-lg-3";
const userAvatarClass = "symbol-35px symbol-md-40px";

interface Props {
  details: any;
}

const Navbar = ({ details }: Props) => {
  const screenWidth = useScreenWidth();

  const { currentUser, logout } = useAuth();
  const [isUser, setIsUser] = useState(localStorage.getItem("role") === "User");
  useEffect(() => {
    setIsUser(localStorage.getItem("role") === "User");
  }, [currentUser]);

  return (
    <div className="app-navbar flex-shrink-0 pe-2 ">
      <div className={clsx("app-navbar-item ms-2", itemClass)}>
        {screenWidth > 992 ? (
          <div
            className={clsx("cursor-pointer symbol ", userAvatarClass)}
            data-kt-menu-trigger={"{default: 'click', lg: 'hover'}"}
            data-kt-menu-attach="parent"
            data-kt-menu-placement="bottom-end"
          >
            <div className={"d-flex justify-content-end align-items-center"}>
              <span
                className="fs-3 fw-bold me-2"
                style={{ color: "rgb(174, 2, 212)" }}
              >
                {details?.roleAndPermissions?.roleName === "Admin" &&
                localStorage.getItem("role") === "Admin"
                  ? "Admin"
                  : details?.brandInfo?.find(
                      (det: any) => det.brandField == "Company Name"
                    )?.value}
              </span>

              <span className="svg-icon svg-icon-2 svg-icon-md-1">
                <i className="fa-solid fa-caret-down"></i>
              </span>
            </div>
          </div>
        ) : (
          <div
            className={clsx("cursor-pointer symbol ", userAvatarClass)}
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasRight"
          >
            <div style={{ maxWidth: "60vw" }}>
              <span
                className="fs-3 fw-bold truncate"
                style={{ color: "rgb(174, 2, 212)" }}
              >
                {isUser
                  ? JSON.stringify(details) !== "{}" &&
                    details?.brandInfo?.find(
                      (det: any) => det.brandField == "Company Name"
                    )?.value
                  : "Admin"}
              </span>
            </div>
          </div>
        )}
        <HeaderUserMenu />
      </div>
    </div>
  );
};
const mapStateToProps = (state: any) => {
  return {
    details: state.loginDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(Navbar);
