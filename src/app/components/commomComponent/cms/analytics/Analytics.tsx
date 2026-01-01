import { connect } from "react-redux";
import {
  getFormResponseAction,
  getSubscribersAction,
} from "../../../../reducers/cmsReducers/analytics/analyticsAction";
import { Title } from "../../common/Title";
import Loader from "../../common/Loader";
import { KTSVG } from "../../../../../_metronic/helpers";
import { useNavigate } from "react-router";
import { cmsRelativePath } from "../../../../helpers/relativePath";
import {
  CMS_CONTACT_FORM_RESPONSE,
  CMS_NEWSLETTER_SUBSCRIBERS,
} from "../../../../helpers/RoutesConstant";
import { useEffect } from "react";

export interface props {
  getFormResponse: Function;
  getNewsletterSubscribers: Function;
  formResponse: any;
  subscribers: any;
}

const Analytics: React.FC<props> = ({
  getFormResponse,
  getNewsletterSubscribers,
  formResponse,
  subscribers,
}) => {
  const navigate = useNavigate();

  const handleSubscriber = () => {
    navigate(cmsRelativePath(`${CMS_NEWSLETTER_SUBSCRIBERS}`));
  };

  const handleFormResponse = () => {
    navigate(cmsRelativePath(`${CMS_CONTACT_FORM_RESPONSE}`));
  };

  useEffect(() => {
    getFormResponse();
    getNewsletterSubscribers();
  }, []);

  if (subscribers.loading || formResponse.loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="app-container container-xxl">
      <Title
        titleName="Analytics"
        backbtnClass="d-none"
        breadcrumbClass="d-none"
      />

      <div className="row">
        {subscribers.data && formResponse.data && (
          <div className="col-lg-3 col-sm-6 col-12 ">
            <div
              className="card card-flush bgi-no-repeat bgi-size-contain bgi-position-x-end mb-6 cursor-pointer"
              style={{
                backgroundColor: "#F1416C",
                backgroundImage: "url('/media/svg/shapes/wave-bg-red.svg')",
              }}
              onClick={handleSubscriber}
            >
              <div className="card-header pt-5 mb-3">
                <div
                  className="d-flex flex-center rounded-circle h-80px w-80px"
                  style={{
                    border: "1px dashed rgba(255, 255, 255, 0.4)",
                    backgroundColor: "#F1416C",
                  }}
                >
                  <KTSVG
                    path="/media/icons/duotune/communication/com004.svg"
                    className="svg-icon-white svg-icon-2hx"
                  />{" "}
                </div>
              </div>
              <div className="card-body d-flex align-items-end mb-3">
                <div className="d-flex align-items-center">
                  <span className="fs-4hx text-white fw-bold me-6">
                    {subscribers.data.total_Record_Count}
                  </span>
                  <div className="fw-bold fs-6 text-white">
                    <span className="d-block">Newsletter</span>
                    <span className="">Subscribers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="col-lg-3 col-sm-6 col-12 ">
          <div
            className="card card-flush bgi-no-repeat bgi-size-contain bgi-position-x-end cursor-pointer"
            style={{
              backgroundColor: "#7239EA",
              backgroundImage: "url('/media/svg/shapes/wave-bg-purple.svg')",
            }}
            onClick={handleFormResponse}
          >
            <div className="card-header pt-5 mb-3">
              <div
                className="d-flex flex-center rounded-circle h-80px w-80px"
                style={{
                  border: "1px dashed rgba(255, 255, 255, 0.4)",
                  backgroundColor: "#7239EA",
                }}
              >
                <KTSVG
                  path="/media/icons/duotune/coding/cod007.svg"
                  className="svg-icon-white svg-icon-2hx"
                />
              </div>
            </div>
            <div className="card-body d-flex align-items-end mb-3">
              <div className="d-flex align-items-center">
                <span className="fs-4hx text-white fw-bold me-6">
                  {formResponse.data.total_Record_Count}
                </span>
                <div className="fw-bold fs-6 text-white">
                  <span className="d-block">Contact Form</span>
                  <span className="">Responses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    subscribers: state.getSubscribersReducer,
    formResponse: state.getFormResponseReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getNewsletterSubscribers: () => dispatch(getSubscribersAction({})),
    getFormResponse: () => dispatch(getFormResponseAction({})),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Analytics);
