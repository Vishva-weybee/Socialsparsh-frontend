import React, { useEffect } from "react";
import { connect } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { appsInfo } from "../../helpers/globalVariables";
import Loader from "../commomComponent/common/Loader";
import { KTSVG } from "@src/_metronic/helpers";
import { getAuth, getRole, useAuth } from "../auth";
import { getRoute, postToReactNative } from "@src/app/helpers/helperFunction";
import "flatpickr/dist/flatpickr.min.css";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { getYourDomainAction } from "@src/app/reducers/cmsReducers/domainDetails/domainAction";
import SelectPlans from "./profile/components/Billing/SelectPlans";
import { loginDetails } from "@src/app/reducers/authReducer/Login/loginAction";
import { useWindowSize } from "@src/_helpers/useWindowSize";

export interface Props {
  loading: boolean;
  apps: any;
  domainDetails: any;
}
const AppScreen: React.FC<Props> = ({ loading, apps, domainDetails }) => {
  const dispatch = useAppDispatch();
  const { logout } = useAuth();
  const location = useLocation();
  useEffect(() => {
    postToReactNative({
      isLast: true,
      token: getAuth(),
      role: getRole(),
    });
  }, [location.pathname]);
  useEffect(() => {
    if (apps && apps.length > 0 && apps.includes(2)) {
      dispatch(getYourDomainAction());
    }
  }, [apps]);

  const details = useAppSelector(
    (state: any) => state.loginDetailsReducer.data
  );

  useEffect(() => {
    if (!details) dispatch(loginDetails());
  }, []);
  const { windowSize } = useWindowSize();

  if (loading) return <Loader fullScreen={true} />;

  const height = `${windowSize.width > 768 ? "96px" : "70px"}`;
  return (
    <div
      className="container-xxl app-container d-flex flex-column justify-content-between"
      style={{
        height: windowSize.width < 335 ? "100%" : `calc(100vh - ${height})`,
      }}
    >
      <div
        className={`text-center d-flex justify-content-center align-items-center ${
          windowSize.width < 335 ? "my-10" : "my-5"
        }`}
      >
        <img
          src="/media/logo/logo black.png"
          className="h-sm-90px h-80px "
          alt="logo"
        />
      </div>
      <div className="d-flex justify-content-between flex-column">
        {apps?.length ? (
          <div className="row justify-content-center align-self-center w-100 gap-5">
            {appsInfo.map((info: any, index: any) => {
              if (apps?.includes(info.id)) {
                return (
                  <Link
                    to={`${getRoute(info, domainDetails?.isHosted)}`}
                    key={index}
                    className=" rounded bg-white d-flex text-center justify-content-center w-150px w-sm-200px border border-2 border-gray-300 border-hover shadow-sm p-4 flex-column text-active-primary"
                  >
                    <KTSVG
                      path={info.logo}
                      className={`svg-icon-1 svg-icon-md-5tx svg-icon-3qx mt-5`}
                      svgClassName=""
                    />
                    <div
                      className="fs-5 fw-bold mt-5 app-name"
                      title={info.name}
                    >
                      {info.name}
                    </div>
                  </Link>
                );
              }
            })}
          </div>
        ) : (
          <div className="my-5">
            <SelectPlans details={details} isUser={true} />
          </div>
        )}
      </div>
      <div
        className={`text-center fw-bold fs-6 text-gray-600 align-self-center ${
          windowSize.width < 335 ? "mt-10" : "my-5"
        }`}
      >
        Powered by
        <img
          src="/media/others/ai.svg"
          className="w-35px h-35px ms-2"
          alt="AI Button"
        />
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.loginDetailsReducer.loading,
    apps: state.loginDetailsReducer?.data?.apps,
    domainDetails: state.getYourDomainReducer.domainDetails,
  };
};

export default connect(mapStateToProps)(AppScreen);
