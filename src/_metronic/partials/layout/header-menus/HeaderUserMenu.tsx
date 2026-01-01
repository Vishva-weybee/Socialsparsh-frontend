import { Link } from "react-router-dom";
import { useAuth } from "../../../../app/components/auth";
import {
  HELP_SUPPORT,
  MY_PROFILE,
  PROFILE_BUSINESS_DETAILS,
  USER_BILLING,
} from "../../../../app/helpers/RoutesConstant";
import { connect } from "react-redux";
import { loginDetails } from "../../../../app/reducers/authReducer/Login/loginAction";
import { profileRelativePath } from "../../../../app/helpers/relativePath";
import { useEffect, useState } from "react";

export interface props {
  details: any;
  error: any;
  loading: any;
  permissions: any;
}

const HeaderUser: React.FC<props> = ({
  details,
  error,
  loading,
  permissions,
}) => {
  const { currentUser, logout } = useAuth();
  const [isUser, setIsUser] = useState(localStorage.getItem("role") === "User");
  useEffect(() => {
    setIsUser(localStorage.getItem("role") === "User");
  }, [currentUser]);

  return (
    <div
      className="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg menu-state-primary fw-bold py-4 fs-6 w-275px"
      data-kt-menu="true"
    >
      <div className="menu-item px-3">
        <div className="menu-content d-flex align-items-center px-3">
          <div className="symbol symbol-50px me-5">
            <span className="symbol-label bg-primary text-inverse-primary fw-bold fs-1">
              {details?.roleAndPermissions?.roleName === "Admin" &&
              localStorage.getItem("role") === "Admin"
                ? "A"
                : details?.brandInfo
                    ?.find((det: any) => det.brandField == "Company Name")
                    ?.value.charAt(0)}
            </span>
          </div>

          <div className="d-flex flex-column">
            <div className="fw-bolder d-flex align-items-center fs-5 capitalize">
              {details?.roleAndPermissions?.roleName === "Admin" &&
              localStorage.getItem("role") === "Admin"
                ? "Admin"
                : details?.brandInfo?.find(
                    (det: any) => det.brandField == "Company Name"
                  )?.value}
            </div>
            <div className="fw-bold text-muted fs-7">
              {JSON.stringify(details) !== "{}" &&
                details?.brandInfo?.find(
                  (det: any) => det.brandField == "Email"
                )?.value}
            </div>
          </div>
        </div>
      </div>
      <div className="separator my-2"></div>

      {isUser && (
        <>
          <div className="menu-item px-5 my-1">
            <Link
              to={profileRelativePath(PROFILE_BUSINESS_DETAILS)}
              className="menu-link px-5"
            >
              General Settings
            </Link>
          </div>
          <div className="menu-item px-5 my-1">
            <Link
              to={profileRelativePath(USER_BILLING)}
              className="menu-link px-5"
            >
              My Subscriptions
            </Link>
          </div>
        </>
      )}

      <div className="menu-item px-5 my-1">
        <Link to={profileRelativePath(HELP_SUPPORT)} className="menu-link px-5">
          Help & Support
        </Link>
      </div>

      <div className="menu-item px-5 my-1">
        <Link to={profileRelativePath(MY_PROFILE)} className="menu-link px-5">
          Change Password
        </Link>
      </div>

      <div className="menu-item px-5">
        <a onClick={logout} className="menu-link px-5">
          Sign Out
        </a>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.loginDetailsReducer.loading,
    error: state.loginDetailsReducer.error,
    details: state.loginDetailsReducer.data,
    permissions:
      state.loginDetailsReducer.data?.roleAndPermissions?.permissions,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {};
};

const HeaderUserMenu = connect(mapStateToProps, mapDispatchToProps)(HeaderUser);
export { HeaderUserMenu };
