import { Link, useLocation } from "react-router-dom";
import { KTSVG, toAbsoluteUrl } from "../../../helpers";
import { useLayout } from "../../core";
import {
  HOME_PAGE,
  ADMIN_HOME_PAGE,
} from "../../../../app/helpers/RoutesConstant";
import {
  SETTINGS,
  SOCIAL_SPARSH,
} from "../../../../app/helpers/GlobalConstants";
import {
  getCurrentAppName,
  getRoute,
  useScreenWidth,
} from "../../../../app/helpers/helperFunction";
import { connect } from "react-redux";
import { appsInfo } from "../../../../app/helpers/globalVariables";

interface Props {
  permissions: any;
  details: any;
  apps: number[];
  domainDetails: any;
}

const SidebarLogo: React.FC<Props> = ({
  permissions,
  details,
  apps,
  domainDetails,
}) => {
  const screenWidth = useScreenWidth();
  const { config } = useLayout();
  const location = useLocation();
  const appSidebarDefaultMinimizeDesktopEnabled =
    config?.app?.sidebar?.default?.minimize?.desktop?.enabled;
  const appSidebarDefaultCollapseDesktopEnabled =
    config?.app?.sidebar?.default?.collapse?.desktop?.enabled;
  const toggleType = appSidebarDefaultCollapseDesktopEnabled
    ? "collapse"
    : appSidebarDefaultMinimizeDesktopEnabled
    ? "minimize"
    : "";
  const toggleState = appSidebarDefaultMinimizeDesktopEnabled ? "active" : "";
  const appSidebarDefaultMinimizeDefault =
    config.app?.sidebar?.default?.minimize?.desktop?.default;

  return (
    <div className="app-navbar flex-shrink-0 pe-3">
      <div
        className={`app-sidebar-logo px-sm-6 pe-4 ps-0`}
        id="kt_app_sidebar_logo"
      >
        {/* admin mobile menu */}
        {localStorage.getItem("role") === "Admin" && (
          <>
            <div className="app-navbar-item d-lg-none">
              <div
                className="btn btn-icon btn-active-color-primary w-35px h-35px"
                id="kt_app_sidebar_mobile_toggle"
              >
                <KTSVG path="/media/icons/duotune/abstract/abs015.svg" />
              </div>
            </div>
            <div className="app-navbar-item ">
              <Link
                to={
                  details?.roleAndPermissions?.roleName === "Admin"
                    ? ADMIN_HOME_PAGE
                    : HOME_PAGE
                }
                className="h1 m-0 text-primary"
              >
                {SOCIAL_SPARSH}
              </Link>
            </div>
          </>
        )}
        {/* admin Logo big */}

        {/* user desktop menu */}
        {localStorage.getItem("role") === "User" && (
          <div
            className="app-sidebar-logo pe-4 ps-0 flex-column justify-content-center align-items-start cursor-pointer d-lg-none"
            id="kt_app_sidebar_logo"
          >
            <Link
              to={
                details?.roleAndPermissions?.roleName === "Admin"
                  ? ADMIN_HOME_PAGE
                  : HOME_PAGE
              }
              className="fs-7 cursor-pointer m-0 text-primary"
            >
              {SOCIAL_SPARSH}
            </Link>
            <div
              className="h1 d-flex justify-content-start align-items-start mb-0 "
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasBottom"
            >
              {getCurrentAppName(location)?.name ? (
                <>
                  <span className="me-4 fw-semibold">
                    {getCurrentAppName(location)?.name}
                  </span>
                  <span className="svg-icon svg-icon-2 svg-icon-md-1">
                    <i className="fa-solid fa-caret-down"></i>
                  </span>
                </>
              ) : (
                <>
                  <span className="me-4 fw-semibold">
                    {location.pathname.includes("profile") && SETTINGS}
                  </span>
                  {location.pathname.includes("profile") && (
                    <span className="svg-icon svg-icon-2 svg-icon-md-1">
                      <i className="fa-solid fa-caret-down"></i>
                    </span>
                  )}
                </>
              )}
            </div>
          </div>
        )}
        {/* user mobile menu */}
        {localStorage.getItem("role") === "User" && (
          <>
            <div className="app-navbar-item d-none d-lg-flex">
              <Link
                to={
                  details?.roleAndPermissions?.roleName === "Admin"
                    ? ADMIN_HOME_PAGE
                    : HOME_PAGE
                }
                className="h1 m-0 text-primary"
              >
                {SOCIAL_SPARSH}
              </Link>
            </div>
            <div className="app-navbar-item ms-1 ms-md-11 d-none d-lg-flex">
              {getCurrentAppName(location)?.name && (
                <div
                  className="btn btn-icon btn-custom w-30px h-30px w-md-40px h-md-40px"
                  data-kt-menu-trigger="{default: 'click', lg: 'hover'}"
                  data-kt-menu-attach="parent"
                  data-kt-menu-placement="bottom-start"
                >
                  <span className="fs-4 me-2 text-primary">
                    {getCurrentAppName(location)?.name}
                  </span>
                  <span className="svg-icon svg-icon-2 svg-icon-md-1">
                    <i className="fa-solid fa-caret-down"></i>
                  </span>
                </div>
              )}

              <div
                className="menu menu-sub menu-sub-dropdown menu-column w-100 w-sm-350px"
                data-kt-menu="true"
              >
                <div className="card">
                  <div className="px-3 py-6">
                    <div className="mh-450px scroll-y me-n5 px-5">
                      <div className="row g-2 d-flex justify-content-center">
                        {appsInfo.map((info: any, index: any) => {
                          if (apps?.includes(info.id)) {
                            return (
                              <div className="menu-item col-6 p-0" key={index}>
                                <Link
                                  to={getRoute(info, domainDetails?.isHosted)}
                                  className={`menu-link d-flex flex-column flex-center text-center rounded py-4 px-3 me-4 ${
                                    location.pathname.includes(info.app)
                                      ? "text-primary bg-light"
                                      : "text-hover-primary bg-hover-light text-gray-800"
                                  }`}
                                >
                                  <img
                                    src={toAbsoluteUrl(info.logo)}
                                    className="w-30px h-30px mb-2"
                                    alt={info.name}
                                  />
                                  <span className="fw-semibold fs-6">
                                    {info.name}
                                  </span>
                                </Link>
                              </div>
                            );
                          }
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    permissions:
      state.loginDetailsReducer.data?.roleAndPermissions?.permissions,
    details: state.loginDetailsReducer.data,
    apps: state.loginDetailsReducer.data?.apps,
    domainDetails: state.getYourDomainReducer.domainDetails,
  };
};

export default connect(mapStateToProps)(SidebarLogo);
