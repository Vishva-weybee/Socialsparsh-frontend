import { Dispatch, useEffect, useState } from "react";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import clsx from "clsx";
import { connect, useDispatch } from "react-redux";
import { Modal } from "react-bootstrap";
import PhoneInput from "react-phone-input-2";
import ReactGA from "react-ga4";
import moment from "moment";
import "react-phone-input-2/lib/bootstrap.css";
import { HOME_PAGE, ON_BOARDING } from "@helpers/RoutesConstant";
import { loginDetails } from "@reducers/authReducer/Login/loginAction";
import { adminRelativePath } from "@helpers/relativePath";
import { useScreenWidth } from "@helpers/helperFunction";
import {
  hideOtp,
  showOtp,
} from "@reducers/authReducer/OtpVerify/optVerfiyAction";
import { useAuth } from "../core/Auth";
import { login } from "../core/_requests";
import LoginwithOtpModal from "./LoginwithOtpModal";
import Logo from "./Logo";
import InputPass from "@components/commomComponent/common/InputPass";
import { countryCodes } from "@src/app/helpers/globalVariables";
import usePolicyModal from "../../PrivacyPolicies/usePolicyModal";
import PolicyModal from "../../PrivacyPolicies/PolicyModal";

const NewLogin = ({
  showModal,
  showOtpPopup,
}: {
  showModal: boolean;
  showOtpPopup: Function;
}) => {
  const [loading, setLoading] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const { saveAuth, setCurrentUser } = useAuth();
  const dispatch: Dispatch<any> = useDispatch();
  const navigate = useNavigate();
  const screenWidth = useScreenWidth();
  const { activePolicy, openPolicyModal, closePolicyModal, policyTitle, PolicyComponent } = usePolicyModal();

  const loginSchema = Yup.object().shape({
    phoneNumber: Yup.string().required("Mobile number is required"),
    // .matches(/^[0-9]{10}$/, "Mobile number is not valid"),
    password: Yup.string()
      .min(6, "Minimum 6 symbols")
      // .max(50, "Maximum 50 symbols")
      .required("Password is required"),
  });

  const initialValues = {
    type: "password",
    phoneNumber: localStorage.getItem("mobileNo") || "",
    password: "",
    mobileOtp: "",
  };

  const formik = useFormik({
    initialValues,
    validationSchema: loginSchema,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values, { setStatus, setSubmitting }: any) => {
      setLoading(true);

      try {
        const tokenInfo = await login(values);
        if (tokenInfo.data.data !== null) {
          ReactGA.set({
            userId: tokenInfo.data.data.userName,
          });
          ReactGA.event("login", {
            category: "Account",
            label: moment(),
            number: tokenInfo.data.data.userName,
          });
          saveAuth(tokenInfo.data);
          setCurrentUser(tokenInfo.data);
          localStorage.removeItem("mobileNo");

          localStorage.setItem(
            "role",
            tokenInfo.data.data.roleAndPermissions.roleName
          );
          if (tokenInfo.data.data.roleAndPermissions.roleName === "Admin") {
            navigate(adminRelativePath(""));
          } else {
            if (tokenInfo?.data?.data?.isBrandInfoCompleted === false && tokenInfo?.data?.data?.isSkipped === false) {
              navigate(ON_BOARDING);
            } else {
              navigate(`${HOME_PAGE}`);
              // if (tokenInfo?.data?.data?.apps.includes(1)) {
              //   navigate(socialRelativePath(SOCIAL_TEMPLATE_UI));
              // } else {
              //   navigate("/");
              // }
            }
          }

          dispatch(loginDetails());
        } else {
          showOtpPopup();
        }
      } catch (error: any) {
        saveAuth(undefined);
        setStatus(
          error.response?.data?.message ||
            error.response?.data?.error?.errorMessage ||
            "Something went wrong."
        );
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (localStorage.getItem("kt-auth-react-v")) {
      navigate(-1);
    }
  }, []);

  useEffect(() => {
    const elem = document.getElementsByClassName(
      "selected-flag"
    )[0] as HTMLDivElement;
    elem.tabIndex = 1;
  }, []);

  // const [isIos, setIsIos] = useState<boolean>(false);

  // const type = new MobileDetect(window.navigator.userAgent);
  // useEffect(() => {
  //   if (type.os() === "iOS") {
  //     setIsIos(true);
  //   } else {
  //     setIsIos(false);
  //   }
  // }, [type]);

  function isApple() {
    return /iPad|iPhone|iPod|Mac OS X/.test(navigator.userAgent);
  }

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
              onSubmit={formik.handleSubmit}
              noValidate
              id="kt_sign_in_form"
              data-kt-redirect-url="../../demo1/dist/index.html"
              action="#"
            >
              <div className="text-start mb-10">
                <h1
                  className="text-dark mb-3 fs-3x"
                  data-kt-translate="sign-in-title"
                >
                  Sign in
                </h1>
              </div>

              {formik.status && (
                <div className="mb-10 alert alert-danger">
                  <div className="alert-text font-weight-bold">
                    {formik.status}
                  </div>
                </div>
              )}

              <div className="fv-row mb-8">
                <PhoneInput
                  onlyCountries={countryCodes}
                  country={"in"}
                  value={formik.values.phoneNumber}
                  onChange={(phone) => {
                    formik.setFieldValue("phoneNumber", phone);
                    formik.setStatus(undefined);
                    formik.setFieldError("phoneNumber", "");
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
                {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                  <div className="fv-plugins-message-container">
                    <div className="fv-help-block">
                      <span role="alert">{formik.errors.phoneNumber}</span>
                    </div>
                  </div>
                )}
                {/* <input
                  autoFocus
                  placeholder="Mobile Number"
                  {...formik.getFieldProps("phoneNumber")}
                  className={clsx("form-control bg-transparent ", {
                    "is-invalid":
                      formik.touched.phoneNumber && formik.errors.phoneNumber,
                  })}
                  type="number"
                  name="phoneNumber"
                  onChange={(e: any) => {
                    formik.setFieldValue("phoneNumber", e.target.value);
                    formik.setStatus(undefined);
                    formik.setFieldError("phoneNumber", "");
                  }}
                />
                {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                  <div className="fv-plugins-message-container">
                    <div className="fv-help-block">
                      <span role="alert">{formik.errors.phoneNumber}</span>
                    </div>
                  </div>
                )} */}
              </div>

              <div className="fv-row mb-8">
                <InputPass
                  formik={formik}
                  placeholder="Password"
                  fieldProp="password"
                  touched={formik.touched.password}
                  errors={formik.errors.password}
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

              <div className="d-flex mb-10">
                <button
                  id="kt_sign_in_submit"
                  className={`btn btn-primary flex-shrink-0 ${
                    screenWidth < 575 ? "" : "me-2"
                  }`}
                  type="submit"
                  disabled={formik.isSubmitting}
                >
                  <span
                    className="indicator-label"
                    data-kt-translate="sign-in-submit"
                  >
                    {!loading && (
                      <span className="indicator-label">Sign in </span>
                    )}
                    {loading && (
                      <span
                        className="indicator-progress"
                        style={{ display: "block" }}
                      >
                        Sign in...{" "}
                        <span
                          className={`spinner-border spinner-border-sm align-middle ms-1  ${
                            screenWidth < 575 ? "w-9px h-9px" : ""
                          }`}
                        ></span>
                      </span>
                    )}
                  </span>
                </button>

                <div className="d-flex align-items-center">
                  <div
                    className="text-gray-400 fw-semibold fs-6 m-3 me-md-6"
                    data-kt-translate="general-or"
                  >
                    Or
                  </div>

                  <Link
                    to="/auth/login-with-otp"
                    onClick={() =>
                      localStorage.setItem(
                        "mobileNo",
                        formik.values.phoneNumber
                      )
                    }
                  >
                    <button
                      type="button"
                      data-toggle="modal"
                      data-target="#exampleModalCenter"
                      className={`btn rounded-pill link-primary`}
                      style={{ background: "#ececec" }}
                    >
                      {/* {screenWidth > 575 && (
                          <i className="fa-brands fa-whatsapp text-info fs-1" />
                        )} */}
                      Sign in with OTP
                    </button>
                  </Link>
                  <LoginwithOtpModal
                    show={showModal}
                    formik={formik}
                    setTimerRunning={setTimerRunning}
                    timerRunning={timerRunning}
                  />
                </div>
              </div>

              {!isApple() && (
                <div className="d-flex flex-stack flex-wrap gap-3 fs-base fw-semibold ">
                  <div className="m-0">
                    <span
                      className="text-gray-400 fw-bold fs-5 me-2"
                      data-kt-translate="sign-in-head-desc"
                    >
                      Not a member yet?
                    </span>
                    <Link
                      to="/auth/registration"
                      className="link-primary mx-2 fw-bold text-start fw-bold fs-6"
                      onClick={() =>
                        localStorage.setItem(
                          "mobileNo",
                          formik.values.phoneNumber
                        )
                      }
                    >
                      Sign up
                    </Link>
                  </div>
                </div>
              )}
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
        className="d-none d-lg-flex flex-lg-row-fluid w-50 bgi-size-cover bgi-position-y-center bgi-position-x-start bgi-no-repeat"
        style={{ backgroundImage: `url(/media/auth/auth-bg.png)` }}
      ></div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    showModal: state.mobileVerfiyReducer.otp,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    hideOtpPopup: () => dispatch(hideOtp()),
    showOtpPopup: () => dispatch(showOtp()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(NewLogin);
