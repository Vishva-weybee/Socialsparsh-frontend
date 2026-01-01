import { Link, useLocation, useParams } from "react-router-dom";
import {
  adminRelativePath,
  profileRelativePath,
} from "../../../helpers/relativePath";
import {
  BUSINESS_CAT,
  LOCATION,
  NOTIFICATIONS,
  PROFILE_BUSINESS_DETAILS,
  PROFILE_CONNECTED_ACCOUNTS,
  USER_BUSINESS_CAT,
  USER_BUSINESS_DETAILS,
  USER_COMPANY_DETAILS,
  USER_DETAILS,
  USER_FRAMES,
  USER_SOCIAL_ACCOUNT,
} from "../../../helpers/RoutesConstant";
import { useScreenWidth } from "../../../helpers/helperFunction";
import { useAuth } from "../../auth";
import { useEffect, useState } from "react";
import { connect } from "react-redux";

interface Props {
  details: any;
  brandInfo: any;
}

const ProfileHeaderSubComp = ({ details, brandInfo }: Props) => {
  const location = useLocation();
  let { id, userName } = useParams();
  const screenWidth = useScreenWidth();
  const { currentUser, logout } = useAuth();
  const [isUser, setIsUser] = useState(localStorage.getItem("role") === "User");

  useEffect(() => {
    setIsUser(localStorage.getItem("role") === "User");
  }, [currentUser]);

  return (
    <div>
      <div className="card pt-5 px-5 pb-0 mb-3">
        <div className="d-flex  justify-content-between">
          <div className="d-flex flex-wrap col-lg-10">
            {!id && (
              <div className="me-7 mb-4">
                <div className="symbol symbol-50px">
                  <span className="symbol-label bg-primary text-inverse-primary fw-bold fs-1 uppercase">
                    {JSON.stringify(details) !== "{}" &&
                      details?.brandInfo
                        ?.find((det: any) => det.brandField == "Company Name")
                        ?.value.charAt(0)}
                  </span>
                </div>
              </div>
            )}
            
          </div>
        </div>

        <div className="d-flex overflow-auto h-55px tabs-container">
          <ul className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap">
            <li className="nav-item profile-tab-width">
              <Link
                className={
                  `nav-link text-primary me-6 ` +
                  (location.pathname.includes(PROFILE_BUSINESS_DETAILS) &&
                    "active")
                }
                to={
                  id
                    ? adminRelativePath(
                        `${USER_DETAILS}/${userName}/${USER_COMPANY_DETAILS}/${id}`
                      )
                    : profileRelativePath(PROFILE_BUSINESS_DETAILS)
                }
              >
                Company Details
              </Link>
            </li>
            <li className="nav-item profile-tab-width">
              <Link
                className={
                  `nav-link text-primary me-6 ` +
                  (location.pathname.includes(BUSINESS_CAT) && "active")
                }
                to={
                  id
                    ? adminRelativePath(
                        `${USER_DETAILS}/${userName}/${USER_BUSINESS_CAT}/${id}`
                      )
                    : profileRelativePath(BUSINESS_CAT)
                }
              >
                {isUser
                  ? (JSON.stringify(details) !== "{}" &&
                      details?.brandInfo?.find(
                        (det: any) => det.brandField == "Business Type"
                      )?.value + "s") ||
                    "Business Category"
                  : brandInfo?.data?.businessType || "Business Category"}
              </Link>
            </li>

            <li className="nav-item profile-tab-width">
              <Link
                className={
                  `nav-link text-primary me-6 ` +
                  (location.pathname.includes(LOCATION) && "active")
                }
                to={
                  id
                    ? adminRelativePath(
                        `${USER_DETAILS}/${userName}/${USER_BUSINESS_DETAILS}/${id}`
                      )
                    : profileRelativePath(LOCATION)
                }
              >
                Business Details
              </Link>
            </li>
            <li className="nav-item profile-tab-width">
              <Link
                className={
                  `nav-link text-primary me-6 ` +
                  (location.pathname.includes(PROFILE_CONNECTED_ACCOUNTS) &&
                    "active")
                }
                to={
                  id
                    ? adminRelativePath(
                        `${USER_DETAILS}/${userName}/${USER_SOCIAL_ACCOUNT}/${id}`
                      )
                    : profileRelativePath(PROFILE_CONNECTED_ACCOUNTS)
                }
              >
                Social Accounts
              </Link>
            </li>

            <li className="nav-item profile-tab-width">
              <Link
                className={
                  `nav-link text-primary me-6 ` +
                  (location.pathname.includes(NOTIFICATIONS) && "active")
                }
                to={
                  id
                    ? adminRelativePath(
                        `${USER_DETAILS}/${userName}/${NOTIFICATIONS}/${id}`
                      )
                    : profileRelativePath(NOTIFICATIONS)
                }
              >
                Notifications
              </Link>
            </li>
            {id && brandInfo.success === true && (
              <>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={`nav-link text-primary me-6 `}
                    to={adminRelativePath(`manage/post?Search=${userName}`)}
                  >
                    Posts
                  </Link>
                </li>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={`nav-link text-primary me-6 `}
                    to={adminRelativePath(`manage/web?Search=${userName}`)}
                  >
                    Web Updates
                  </Link>
                </li>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={`nav-link text-primary me-6 `}
                    to={adminRelativePath(`manage/website?Search=${userName}`)}
                  >
                    Websites
                  </Link>
                </li>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={`nav-link text-primary me-6 `}
                    to={adminRelativePath(`manage/bot?Search=${userName}`)}
                  >
                    Bots
                  </Link>
                </li>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={`nav-link text-primary me-6 `}
                    to={adminRelativePath(`manage/card?Search=${userName}`)}
                  >
                    Cards
                  </Link>
                </li>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={`nav-link text-primary me-6 `}
                    to={adminRelativePath(`manage/campaign?Search=${userName}`)}
                  >
                    Campaigns
                  </Link>
                </li>
                <li className="nav-item profile-tab-width">
                  <Link
                    className={
                      `nav-link text-primary me-6 ` +
                      (location.pathname.includes(USER_FRAMES) && "active")
                    }
                    to={adminRelativePath(
                      `${USER_DETAILS}/${userName}/${USER_FRAMES}/${id}`
                    )}
                  >
                    Frames
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    details: state.loginDetailsReducer.data,
    brandInfo: state.addBrandInfoReducer.res,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export default connect(mapStateToProps, null)(ProfileHeaderSubComp);
