import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCurrentAppName } from "../../../../helpers/helperFunction";
import { connect } from "react-redux";

import { lazy, useState } from "react";
import { KTSVG } from "../../../../../_metronic/helpers";
import {
  CMS_ANALYTICS,
  CMS_LATEST_UPDATES,
  CMS_MANAGE_CONTENT,
  CMS_PUBLISH_WEBSITE,
} from "../../../../helpers/RoutesConstant";
import { cmsRelativePath } from "../../../../helpers/relativePath";
const AlertModal = lazy(
  () => import("@components/commomComponent/common/Modals/AlertModal")
);
interface Props {
  allowPublish: any;
  domainDetails: any;
  details: any;
}
const MobileNav = ({ allowPublish, domainDetails, details }: Props) => {
  const location = useLocation();
  const [isAlertModal, setIsAlertModal] = useState<boolean>(false);
  const cancelAlert = () => setIsAlertModal(false);

  return (
    <>
      {getCurrentAppName(location)?.name !== "Web" ? (
        <nav className="mobile-bottom-nav shadow-lg">
          {getCurrentAppName(location)?.tabs.map((appDetails: any, i: any) => {
            return (
              <div className={`mobile-bottom-nav__item`} key={i}>
                <Link to={appDetails?.path}>
                  <div
                    className={`mobile-bottom-nav__item-content fw-semibold ${
                      location.pathname.includes(appDetails?.activeTab)
                        ? "text-primary"
                        : "text-muted"
                    }`}
                  >
                    <KTSVG
                      path={appDetails?.iconPath}
                      className={`svg-icon-1 svg-icon-${
                        location.pathname.includes(appDetails?.activeTab)
                          ? "primary"
                          : "muted"
                      }`}
                    />
                    {appDetails?.name}
                  </div>
                </Link>
              </div>
            );
          })}
        </nav>
      ) : (
        <>
          {domainDetails && (
            <nav className="mobile-bottom-nav shadow-lg">
              {domainDetails?.isHosted && (
                <>
                  <div className={`mobile-bottom-nav__item`}>
                    <Link to={cmsRelativePath(CMS_ANALYTICS)}>
                      <div
                        className={`mobile-bottom-nav__item-content fw-semibold ${
                          location.pathname.includes("analytics")
                            ? "text-primary"
                            : "text-muted"
                        }`}
                      >
                        <span className="menu-icon">
                          <KTSVG
                            path="/media/icons/duotune/general/gen019.svg"
                            className={`svg-icon-2 ${
                              location.pathname.includes("analytics") &&
                              "svg-icon-primary"
                            }`}
                          />
                        </span>
                        Analytics
                      </div>
                    </Link>
                  </div>
                  <div className={`mobile-bottom-nav__item`}>
                    <Link
                      to={`${cmsRelativePath(CMS_LATEST_UPDATES)}?PageNumber=1`}
                    >
                      <div
                        className={`mobile-bottom-nav__item-content fw-semibold ${
                          location.pathname.includes("updates")
                            ? "text-primary"
                            : "text-muted"
                        }`}
                      >
                        <span className="menu-icon">
                          <KTSVG
                            path="/media/icons/duotune/abstract/abs023.svg"
                            className={`svg-icon-2 ${
                              location.pathname.includes("updates") &&
                              "svg-icon-primary"
                            }`}
                          />
                        </span>
                        Updates
                      </div>
                    </Link>
                  </div>
                </>
              )}

              <div className={`mobile-bottom-nav__item`}>
                <Link
                  to={cmsRelativePath(
                    `${CMS_MANAGE_CONTENT}/${details?.webInfo?.defaultTemplate}`
                  )}
                >
                  <div
                    className={`mobile-bottom-nav__item-content fw-semibold ${
                      location.pathname.includes("manage-content")
                        ? "text-primary"
                        : "text-muted"
                    }`}
                  >
                    <span className="menu-icon">
                      <KTSVG
                        path="/media/icons/duotune/general/gen005.svg"
                        className={`svg-icon-2 ${
                          location.pathname.includes("manage-content") &&
                          "svg-icon-primary"
                        }`}
                      />
                    </span>
                    Content
                  </div>
                </Link>
              </div>

              {allowPublish?.data?.allowPublish ||
              details?.webInfo?.allowPublish ? (
                <div className={`mobile-bottom-nav__item`}>
                  <Link
                    to={cmsRelativePath(
                      `${CMS_PUBLISH_WEBSITE}/${details?.webInfo?.defaultTemplate}`
                    )}
                  >
                    <div
                      className={`mobile-bottom-nav__item-content fw-semibold ${
                        location.pathname.includes("publish-website")
                          ? "text-primary"
                          : "text-muted"
                      }`}
                    >
                      <span className="menu-icon">
                        <KTSVG
                          path="/media/icons/duotune/maps/map004.svg"
                          className={`svg-icon-2 ${
                            location.pathname.includes("publish-website") &&
                            "svg-icon-primary"
                          }`}
                        />
                      </span>
                      Publish
                    </div>
                  </Link>
                </div>
              ) : (
                <div
                  className={`mobile-bottom-nav__item`}
                  onClick={() => setIsAlertModal(true)}
                >
                  <div
                    className={`mobile-bottom-nav__item-content fw-semibold ${
                      location.pathname.includes("publish-website")
                        ? "text-primary"
                        : "text-muted"
                    }`}
                  >
                    <span className="menu-icon">
                      <KTSVG
                        path="/media/icons/duotune/maps/map004.svg"
                        className={`svg-icon-2 ${
                          location.pathname.includes("publish-website") &&
                          "svg-icon-primary"
                        }`}
                      />
                    </span>
                    Publish
                  </div>
                </div>
              )}
            </nav>
          )}
        </>
      )}

      <AlertModal
        alertType=""
        alertTitle=""
        alertBody="Enter data for required fields in Manage Content section"
        confirmBtn="Ok"
        confirmFun={cancelAlert}
        show={isAlertModal}
        onHide={cancelAlert}
      />
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    permissions: state.loginDetailsReducer.data?.roleAndPermissions,
    allowPublish: state.getDetailsReducer,
    details: state.loginDetailsReducer.data,

    domainDetails: state.getYourDomainReducer.domainDetails,
  };
};

export default connect(mapStateToProps)(MobileNav);
