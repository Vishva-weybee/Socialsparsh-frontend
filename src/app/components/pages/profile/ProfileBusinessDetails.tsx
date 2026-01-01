import { useEffect, useState } from "react";
import { connect } from "react-redux";
import BrandInformation from "../social/brandInformation/BrandInformation";
import { useScreenWidth } from "../../../helpers/helperFunction";
import { getBrandInfoAction } from "../../../reducers/onBoardingReducers/onboardingAction";
import Loader from "../../commomComponent/common/Loader";
import { useParams } from "react-router";

interface Props {
  getBrandInfo: Function;
  brandInfo: any;
  error: any;
  loading: boolean;
}

const ProfileBusinessDetails = ({
  brandInfo,
  getBrandInfo,
  loading,
  error,
}: Props) => {
  const { id } = useParams();
  useEffect(() => {
    if (id) {
      getBrandInfo(id);
    } else {
      getBrandInfo();
    }
  }, []);

  const [showEdit, setShowEdit] = useState<any>(false );
  const [showBillingEdit, setShowBillingEdit] = useState<any>(false);
  const screenWidth = useScreenWidth();

  return (
    <>
    {/* Brand Details */}
    <div className={`card mt-0 mt-sm-5 ${id ? "mb-10" : ""}`}>
      <div className="card-header align-items-center px-5">
        <div className="card-title m-0">
          <h3 className="fw-bold m-0">Company Details</h3>
        </div>

        {!showEdit && (
          <div
            className="btn btn-primary align-self-center"
            onClick={() => { setShowEdit(true); setShowBillingEdit(false); }}
          >
            Edit Details
          </div>
        )}
      </div>

      {!showEdit ? (
        <div className="card-body p-5">
          {(loading && !showBillingEdit) ? (
            <Loader />
          ) : (
            <>
              {brandInfo?.data && (
                <>
                  {/* Company Logo */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Company Logo
                    </label>
                    <div className="col-lg-8">
                      <img
                        className="fw-bold fs-6 text-gray-800 brand-info-logo"
                        src={`${brandInfo.data.companyLogo}?v=${Math.random()}`}
                      />
                    </div>
                  </div>
                  {/* Default Color */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Default Color
                    </label>
                    <div className="col-lg-8">
                      <div className="symbol">
                        <span
                          className="symbol-label border-0 h-35px w-75px"
                          style={{
                            backgroundColor: `#${brandInfo?.data?.brandColor}`,
                          }}
                        ></span>
                      </div>
                    </div>
                  </div>
                  {/* Company Name */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Company Name
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${brandInfo.data.companyName}`}</span>
                    </div>
                  </div>
                  {/* Email */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Email
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${brandInfo.data.email || "-"}`}</span>
                    </div>
                  </div>
                  {/* Mobile Number */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Public Mobile Number
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${brandInfo.data.mobileNumber || "-"}`}</span>
                    </div>
                  </div>
                  {/* Website */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Website
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${
                        brandInfo.data.website || "-"
                      }`}</span>
                    </div>
                  </div>
                  {/* Company Address */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Company Address
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">
                        {`${brandInfo.data.address1 || ""}`}
                        {brandInfo.data.address1 && brandInfo.data.address2 ? ", " : ""}
                        {`${brandInfo.data.address2 || ""}`}
                        {brandInfo.data.address2 && brandInfo.data.address3 ? ", " : ""}
                        {`${brandInfo.data.address3 || ""}`}</span>
                    </div>
                  </div>
                  {/* Business Type */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Business Type
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${brandInfo.data.businessType}`}</span>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      ) : (
        <BrandInformation setShowEdit={setShowEdit} isBillingDetails={false} />
      )}
    </div>

    {/* Billing Details */}
    <div className={`card mt-0 mt-5 ${id ? "mb-10" : ""}`}>
      <div className="card-header align-items-center px-5">
        <div className="card-title m-0">
          <h3 className="fw-bold m-0">Billing Details</h3>
        </div>

        {!showBillingEdit && (
          <div
            className="btn btn-primary align-self-center"
            onClick={() => {
              setShowBillingEdit(true); 
              setShowEdit(false)}
            }
          >
            Edit Details
          </div>
        )}
      </div>

      {(!showBillingEdit) ? (
        <div className="card-body p-5">
          {(loading && !showEdit) ? (
            <Loader />
          ) : (
            <>
              {brandInfo?.data && (
                <>
                  {/* Billing Name */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      Billing Name
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${brandInfo.data.billingName}`}</span>
                    </div>
                  </div>
                  {/* GST Number */}
                  <div className="row mb-6">
                    <label className="col-lg-4 fw-semibold text-muted">
                      GST Number
                    </label>
                    <div className="col-lg-8">
                      <span className="fw-bold fs-6 text-gray-800">{`${
                        brandInfo.data.gstNumber || "-"
                      } `}</span>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      ) : (
        <BrandInformation setShowEdit={setShowBillingEdit} isBillingDetails={true} />
      )}
    </div>
    </>
  );
};
const mapStateToProps = (state: any) => {
  return {
    brandInfo: state.addBrandInfoReducer.res,
    loading: state.addBrandInfoReducer.loading,
    error: state.addBrandInfoReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBrandInfo: (id: any) => dispatch(getBrandInfoAction(id && id)),
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ProfileBusinessDetails);
