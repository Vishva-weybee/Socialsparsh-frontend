import { Link } from "react-router-dom";
import { handleKeyDown, useScreenWidth } from "../../../helpers/helperFunction";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Failure,
  hideOtp,
  mobileVerfiyAction,
  otpVerfiyAction,
} from "../../../reducers/authReducer/OtpVerify/optVerfiyAction";
import { connect } from "react-redux";
import clsx from "clsx";
import InputPass from "../../commomComponent/common/InputPass";
import LoginwithOtpModal from "./LoginwithOtpModal";
import { PLEASE_WAIT } from "../../../helpers/GlobalConstants";
import Logo from "./Logo";
import { MOBILE_VERFIY_FAILURE } from "@src/app/reducers/authReducer/actionTypes";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import { getCountryCodesAction } from "@src/app/reducers/countryCodeReducer/countryCodeAction";
import { countryCodes } from "@src/app/helpers/globalVariables";
import usePolicyModal from "../../PrivacyPolicies/usePolicyModal";
import PolicyModal from "../../PrivacyPolicies/PolicyModal";

interface props {
  verifyMobile: Function;
  loadingOtpStatus: boolean;
  errOptStatus: any;
  resOtpStatus: any;
  verifyOtp: any;
  loadingMobileStatus: boolean;
  errMobileStatus: any;
  resMobileStatus: any;
  hideOtpPopup: any;
  showModal: boolean;
  setError: Function;
  getCountryCodes: Function;
  loadingCountryCode: boolean;
  countries: any;
}

const NewRegistration = ({
  verifyMobile,
  loadingMobileStatus,
  errMobileStatus,
  loadingCountryCode,
  countries,
  getCountryCodes,
  showModal,
  verifyOtp,
  setError,
}: props) => {
  const screenWidth = useScreenWidth();
  const [optVerfiy, setOtpVerfiy] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const { activePolicy, openPolicyModal, closePolicyModal, policyTitle, PolicyComponent } = usePolicyModal();

  const initialValues = {
    phoneNumber: localStorage.getItem("mobileNo") || "",
    password: "",
    confirmPassword: "",
    mobileOtp: "",
    referralCode: "",
    countryId: localStorage.getItem("countryId") || 78,
  };

  const registrationSchema = Yup.object().shape({
    phoneNumber: Yup.string()
      // .matches(/^[0-9]{10}$/, "Enter a valid 10 digit Mobile Number")
      .required("Mobile number is required"),
    password: Yup.string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters long"),
    // .matches(
    //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).+$/,
    //   "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character"
    // ),
    confirmPassword: Yup.string()
      .required("Password confirmation is required")
      .oneOf([Yup.ref("password")], "Passwords must match"),
  });

  const otpSchema = Yup.object().shape({
    mobileOtp: Yup.string()
      .required("OTP is required")
      .matches(/^\d{1,6}$/, "Must be exactly 6 digits"),
  });
  useEffect(() => {
    getCountryCodes();
  }, []);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: !showModal ? registrationSchema : otpSchema,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      verifyMobile(
        {
          countryId: values?.countryId || 78,
          phoneNumber: values.phoneNumber,
          password: values.password,
          referralCode: values.referralCode,
        },
        "phonenumber",
        () => {
          setOtpVerfiy(true);
          setTimerRunning(true);
        }
      );
    },
  });

  interface prop {
    tabIndex: number;
  }

  useEffect(() => {
    const elem = document.getElementsByClassName(
      "selected-flag"
    )[0] as HTMLDivElement;
    elem.tabIndex = 1;
  }, []);

  return (
    <>
      <div className="d-flex flex-column flex-column-fluid justify-content-between align-items-center w-lg-50 p-6">
        <div className="d-flex flex-column-fluid flex-column justify-content-between align-items-center w-100 mw-450px">
          <div className="d-block d-lg-none mx-auto">
            <Logo />
            <div className="text-center fw-bold fs-6 text-gray-600 mt-8">
              Powered by
              <img
                src="/media/others/ai.svg"
                className="w-35px h-35px ms-2"
                alt="AI Button"
              />
            </div>
          </div>

          <div className="d-none d-lg-block w-100 pt-4">
            <Logo />
          </div>

          <div className="w-100 mb-10">
            <form
              className="form w-100"
              noValidate
              id="kt_sign_up_form"
              onSubmit={formik.handleSubmit}
            >
              <div className="text-start mb-10">
                <h1
                  className="text-dark mb-3 fs-3x"
                  data-kt-translate="sign-up-title"
                >
                  Sign up
                </h1>
              </div>
              {errMobileStatus && (
                <div className="mb-10 alert alert-danger">
                  <div className="alert-text font-weight-bold">
                    {errMobileStatus}
                  </div>
                </div>
              )}
              <div className="fv-row mb-8">
                <PhoneInput
                  onlyCountries={countryCodes}
                  dropdownClass=""
                  country={"in"}
                  value={formik.values.phoneNumber}
                  onChange={(phone, detail: any) => {
                    formik.setFieldValue("phoneNumber", phone);
                    formik.setFieldError("phoneNumber", "");
                    if (
                      loadingCountryCode === false &&
                      countries?.data &&
                      countries?.data.length > 0
                    ) {
                      const countryId = countries.data.find(
                        (x: any) => x.code.toLowerCase() === detail.countryCode
                      )?.id;
                      formik.setFieldValue("countryId", countryId);
                    }
                  }}
                  inputClass={clsx(
                    `form-control bg-transparent ${
                      formik.touched.phoneNumber && formik.errors.phoneNumber
                        ? "is-invalid"
                        : "input-mobile"
                    }`
                  )}
                  placeholder="Mobile Number"
                  inputStyle={{
                    width: "100%",
                    padding: "0.7rem 0.75rem 0.7rem 60px",
                    border: `1px solid ${
                      formik.touched.phoneNumber && formik.errors.phoneNumber
                        ? "var(--bs-form-invalid-border-color)"
                        : "var(--kt-input-border-color)"
                    }`,

                    color: "var(--kt-input-color)",
                    fontSize: "1.1rem",
                    fontFamily: `var(--bs-body-font-family)`,
                  }}
                />
                {/* <input
                  autoFocus
                  placeholder="Mobile Number"
                  type="number"
                  {...formik.getFieldProps("phoneNumber")}
                  className={clsx("form-control bg-transparent ", {
                    "is-invalid":
                      formik.touched.phoneNumber && formik.errors.phoneNumber,
                  })}
                  onKeyDown={handleKeyDown}
                  onChange={(e: any) => {
                    formik.setFieldValue("phoneNumber", e.target.value);
                    formik.setFieldError("phoneNumber", "");
                  }}
                /> */}
                {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                  <div className="fv-plugins-message-container">
                    <div className="fv-help-block">
                      <span role="alert">{formik.errors.phoneNumber}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="fv-row mb-8" data-kt-password-meter="true">
                <div className="mb-1">
                  <div className="position-relative mb-3">
                    <InputPass
                      formik={formik}
                      fieldProp="password"
                      placeholder="Password"
                      touched={formik.touched.password}
                      errors={formik.errors.password}
                      setError={setError}
                      validateOnChange={true}
                    />

                    {formik.touched.password && formik.errors.password && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">{formik.errors.password}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="fv-row mb-8">
                <InputPass
                  formik={formik}
                  fieldProp="confirmPassword"
                  placeholder="Confirm Password"
                  touched={formik.touched.confirmPassword}
                  errors={formik.errors.confirmPassword}
                  setError={setError}
                  validateOnChange={true}
                />
                {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword && (
                    <div className="fv-plugins-message-container">
                      <div className="fv-help-block">
                        <span role="alert">
                          {formik.errors.confirmPassword}
                        </span>
                      </div>
                    </div>
                  )}
              </div>

              {/* <div className="fv-row mb-8">
                  <input
                    placeholder="Referral Code"
                    type="text"
                    autoComplete="off"
                    {...formik.getFieldProps("referralCode")}
                    className={clsx("form-control bg-transparent")}
                  />
                </div> */}

              <div
                className={`d-flex flex-stack flex-column  align-items-start`}
              >
                <button
                  type="submit"
                  data-bs-toggle="modal"
                  data-bs-target="#kt_modal_1"
                  className="btn btn-primary me-4 mb-10"
                  disabled={!formik.isValid && loadingMobileStatus}
                >
                  <span className="indicator-label">
                    {formik.isValid && loadingMobileStatus
                      ? PLEASE_WAIT
                      : "Send OTP"}
                  </span>
                </button>

                <LoginwithOtpModal
                  show={showModal}
                  optVerfiy={verifyOtp}
                  formik={formik}
                  setTimerRunning={setTimerRunning}
                  timerRunning={timerRunning}
                />

                <div className={`d-flex align-items-center`}>
                  <span
                    className="text-gray-400 fw-bold fs-5 me-2"
                    data-kt-translate="sign-in-head-desc"
                  >
                    Already a member?
                  </span>
                  <Link
                    to="/auth/login"
                    className="link-primary mx-2 fw-bold text-start fw-bold fs-6"
                    onClick={() =>
                      localStorage.setItem("mobileNo",formik.values.phoneNumber)
                    }
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </form>
          </div>

          <div className="fv-row text-gray-400 fw-semibold fs-6 w-100">
            <span
              onClick={() => openPolicyModal("terms")}
              className="cursor-pointer me-2"
            >
              <span className="link-primary">Terms and Conditions</span>
            </span>

            <span
              className="cursor-pointer ms-2 me-2"
              onClick={() => openPolicyModal("privacy")}
            >
              <span className="link-primary">Privacy Policy</span>
            </span>

            <span
              className="cursor-pointer ms-2"
              onClick={() => openPolicyModal("childSafety")}
            >
              <span className="link-primary">Child Safety Policy</span>
            </span>
          </div>
        </div>
      </div>

      {activePolicy && PolicyComponent && (
        <PolicyModal show={!!activePolicy} onHide={closePolicyModal} title={policyTitle} Component={PolicyComponent} />
      )}

      <div
        className="d-none d-lg-flex flex-lg-row-fluid w-50 bgi-size-cover bgi-position-y-center bgi-position-x-start bgi-no-repeat "
        style={{ backgroundImage: "url(/media/auth/auth-bg.png)" }}
      ></div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingMobileStatus: state.mobileVerfiyReducer.loading,
    errMobileStatus: state.mobileVerfiyReducer.error,
    resMobileStatus: state.mobileVerfiyReducer.res,

    loadingOtpStatus: state.optVerfiyReducer.loading,
    errOptStatus: state.optVerfiyReducer.error,
    resOtpStatus: state.optVerfiyReducer,
    showModal: state.mobileVerfiyReducer.otp,

    loadingCountryCode: state.countryCodeReducer.loading,
    countries: state.countryCodeReducer.countryCode,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    verifyMobile: (values: any, type: any, callback: Function) =>
      dispatch(mobileVerfiyAction(values, type, callback)),
    verifyOtp: (phoneNumber: any, otp: any) =>
      dispatch(otpVerfiyAction(phoneNumber, otp)),
    hideOtpPopup: () => dispatch(hideOtp()),
    setError: (error: any) => dispatch(Failure(MOBILE_VERFIY_FAILURE, error)),
    getCountryCodes: () => dispatch(getCountryCodesAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(NewRegistration);
