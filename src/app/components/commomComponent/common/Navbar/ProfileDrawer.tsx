import { connect } from "react-redux";
import { KTSVG } from "../../../../../_metronic/helpers";
import hasPermission from "../../../auth/core/hasPermission";
import {
  adminRelativePath,
  profileRelativePath,
} from "../../../../helpers/relativePath";
import {
  BUSINESS_CAT,
  HELP_SUPPORT,
  LOCATION,
  MY_PROFILE,
  NOTIFICATIONS,
  PROFILE_BUSINESS_DETAILS,
  PROFILE_CONNECTED_ACCOUNTS,
  USER_AND_ROLES,
  USER_BILLING,
  USER_LISTING,
} from "../../../../helpers/RoutesConstant";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../auth";
import { SidebarMenuItemWithSub } from "../../../../../_metronic/layout/components/sidebar/sidebar-menu/SidebarMenuItemWithSub";

interface Props {
  permissions: any;
  details: any;
}

const ProfileDrawer: React.FC<Props> = ({ permissions, details }) => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const isAdmin = localStorage.getItem("role") === "Admin";
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex={-1}
      id="offcanvasRight"
      aria-labelledby="offcanvasRightLabel"
      data-bs-backdrop="false"
    >
      <div className="card w-100 rounded-0" id="kt_drawer_chat_messenger">
        {/* Header */}
        <div
          className="card-header align-items-center"
          id="kt_drawer_chat_messenger_header"
        >
          <div className="d-flex align-items-center flex-grow-1 gap-4">
            <div className="symbol symbol-40px">
              <span className="symbol-label bg-primary text-inverse-primary fw-bold fs-1 uppercase">
                {isAdmin
                  ? "A"
                  : JSON.stringify(details) !== "{}" &&
                    details?.brandInfo
                      ?.find((det: any) => det.brandField == "Company Name")
                      ?.value.charAt(0)}
              </span>
            </div>
            <div className="d-flex flex-column">
              <div className="fw-bolder d-flex align-items-center fs-5 capitalize">
                {isAdmin
                  ? "Admin"
                  : JSON.stringify(details) !== "{}" &&
                    details?.brandInfo?.find(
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

          <div
            className="btn btn-sm btn-icon btn-active-light-primary"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <KTSVG
              path="/media/icons/duotune/arrows/arr061.svg"
              className="svg-icon-2x"
            />
          </div>
        </div>

        {/* Body */}
        <div className="h-auto">
          <div className="card-body border-top py-0">
            <div className="mt-5">
              {hasPermission({
                permissions,
                requiredPermission: "Generic_Users_CanView",
              }) && (
                <>
                  <Link
                    to={adminRelativePath(USER_LISTING)}
                    className="d-flex align-items-center"
                  >
                    <i className="fa-solid fa-users fs-2 me-6"></i>
                    <div className="fs-5 text-dark text-hover-primary fw-bold text-reset text-primary">
                      View Users
                    </div>
                  </Link>
                  <div className="separator separator-dashed my-5"></div>
                </>
              )}
              {hasPermission({
                permissions,
                requiredPermission: "Generic_UserAndRoles_CanView",
              }) && (
                <>
                  <Link
                    to={adminRelativePath(USER_AND_ROLES)}
                    className="d-flex align-items-center"
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen049.svg"
                      className="svg-icon svg-icon-2x me-6"
                    />
                    <div className="fs-5 text-dark text-hover-primary fw-bold text-reset text-primary">
                      Users And Roles
                    </div>
                  </Link>
                  <div className="separator separator-dashed my-5"></div>
                </>
              )}
              {!isAdmin && (
                <div
                  id="kt_app_sidebar_menu_wrapper"
                  className="app-sidebar-wrapper hover-scroll-overlay-y"
                  data-kt-scroll="true"
                  data-kt-scroll-activate="true"
                  data-kt-scroll-dependencies="#kt_app_sidebar_logo, #kt_app_sidebar_footer"
                  data-kt-scroll-wrappers="#kt_app_sidebar_menu"
                  data-kt-scroll-offset="5px"
                  data-kt-scroll-save-state="true"
                >
                  <div
                    className="menu menu-column menu-rounded menu-sub-indention"
                    id="#kt_app_sidebar_menu"
                    data-kt-menu="true"
                    data-kt-menu-expand="false"
                  >
                    <>
                      <SidebarMenuItemWithSub
                        to={"profile"}
                        icon={"/media/icons/duotune/coding/cod001.svg"}
                        title="General Settings"
                        fontIcon="bi-app-indicator"
                      >
                        <div
                          className="menu-sub menu-sub-accordion show m-0 pt-3"
                          kt-hidden-height="74"
                        >
                          <div
                            className="menu-item p-0"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                            data-bs-toggle="offcanvas"
                            data-bs-target="#offcanvasRight"
                          >
                            <Link
                              to={profileRelativePath(PROFILE_BUSINESS_DETAILS)}
                              className={`menu-link  without-sub  ps-0 ${
                                location.pathname.includes(
                                  PROFILE_BUSINESS_DETAILS
                                ) && "active"
                              }`}
                            >
                              <span className="menu-bullet me-8 ms-1">
                                <span className="bullet bullet-dot"></span>
                              </span>
                              <span className="menu-title fw-semibold text-muted fs-6">
                                Company Details
                              </span>
                            </Link>
                          </div>

                          <div
                            className="menu-item p-0"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                            data-bs-toggle="offcanvas"
                            data-bs-target="#offcanvasRight"
                          >
                            <Link
                              to={profileRelativePath(BUSINESS_CAT)}
                              className={`menu-link  without-sub  ps-0 ${
                                location.pathname.includes(BUSINESS_CAT) &&
                                "active"
                              }`}
                            >
                              <span className="menu-bullet me-8 ms-1">
                                <span className="bullet bullet-dot"></span>
                              </span>
                              <span className="menu-title fw-semibold text-muted fs-6">
                                {JSON.stringify(details) !== "{}" &&
                                  details?.brandInfo?.find(
                                    (det: any) =>
                                      det.brandField == "Business Type"
                                  )?.value + "s"}
                              </span>
                            </Link>
                          </div>
                          <div
                            className="menu-item p-0"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                            data-bs-toggle="offcanvas"
                            data-bs-target="#offcanvasRight"
                          >
                            <Link
                              to={profileRelativePath(LOCATION)}
                              className={`menu-link  without-sub  ps-0 ${
                                location.pathname.includes(LOCATION) && "active"
                              }`}
                            >
                              <span className="menu-bullet me-8 ms-1">
                                <span className="bullet bullet-dot"></span>
                              </span>
                              <span className="menu-title fw-semibold text-muted fs-6">
                                Business Details
                              </span>
                            </Link>
                          </div>
                          <div
                            className="menu-item p-0"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                            data-bs-toggle="offcanvas"
                            data-bs-target="#offcanvasRight"
                          >
                            <Link
                              to={profileRelativePath(
                                PROFILE_CONNECTED_ACCOUNTS
                              )}
                              className={`menu-link  without-sub ps-0 ${
                                location.pathname.includes(
                                  PROFILE_CONNECTED_ACCOUNTS
                                ) && "active"
                              }`}
                            >
                              <span className="menu-bullet me-8 ms-1">
                                <span className="bullet bullet-dot"></span>
                              </span>
                              <span className="menu-title fw-semibold text-muted fs-6">
                                Social Accounts
                              </span>
                            </Link>
                          </div>
                          <div
                            className="menu-item p-0"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                            data-bs-toggle="offcanvas"
                            data-bs-target="#offcanvasRight"
                          >
                            <Link
                              to={profileRelativePath(NOTIFICATIONS)}
                              className={`menu-link  without-sub ps-0 ${
                                location.pathname.includes(NOTIFICATIONS) &&
                                "active"
                              }`}
                            >
                              <span className="menu-bullet me-8 ms-1">
                                <span className="bullet bullet-dot"></span>
                              </span>
                              <span className="menu-title fw-semibold text-muted fs-6">
                                Notifications
                              </span>
                            </Link>
                          </div>
                        </div>
                      </SidebarMenuItemWithSub>
                      <div className="separator separator-dashed my-5"></div>
                    </>
                  </div>
                </div>
              )}
              {!isAdmin && (
                <div
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasRight"
                >
                  <Link
                    to={profileRelativePath(USER_BILLING)}
                    className="d-flex align-items-center"
                  >
                    <KTSVG
                      path="/media/icons/duotune/finance/fin002.svg"
                      className="svg-icon svg-icon-2x me-6"
                    />
                    <div className="fs-5 text-dark text-hover-primary fw-bold text-reset text-primary">
                      My Subscriptions
                    </div>
                  </Link>
                  <div className="separator separator-dashed my-5"></div>
                </div>
              )}
              <div data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight">
                <Link
                  to={profileRelativePath(HELP_SUPPORT)}
                  className="d-flex align-items-center"
                >
                  <KTSVG
                    path="/media/icons/duotune/communication/com013.svg"
                    className="svg-icon svg-icon-2x me-6"
                  />
                  <div className="fs-5 text-dark text-hover-primary fw-bold text-reset text-primary">
                    Help & Support
                  </div>
                </Link>
                <div className="separator separator-dashed my-5"></div>
              </div>
              <div data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight">
                <Link
                  to={profileRelativePath(MY_PROFILE)}
                  className="d-flex align-items-center"
                >
                  <KTSVG
                    path="/media/icons/duotune/communication/com006.svg"
                    className="svg-icon svg-icon-2x me-6"
                  />
                  <div className="fs-5 text-dark text-hover-primary fw-bold text-reset text-primary">
                    Change Password
                  </div>
                </Link>
                <div className="separator separator-dashed my-5"></div>
              </div>
              <a
                onClick={logout}
                className="fs-5 text-dark text-hover-primary fw-bold text-reset text-primary mb-5"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasRight"
              >
                <div className="d-flex align-items-center">
                  <i className="fa-solid fa-right-from-bracket fs-1 me-6 ms-2"></i>
                  Sign Out
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    permissions:
      state.loginDetailsReducer.data?.roleAndPermissions?.permissions,
    details: state.loginDetailsReducer.data,
  };
};

const connectPersonalDetails = connect(mapStateToProps)(ProfileDrawer);
export default connectPersonalDetails;
