import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { SOCIAL_TEMPLATE_UI } from "../../../helpers/RoutesConstant";
import { requestOTP, verifyLoginOTP } from "../core/_requests";
import { useAuth } from "../core/Auth";
import { PLEASE_WAIT, SUBMIT } from "../../../helpers/GlobalConstants";
import {
  adminRelativePath,
  homeRelativePath,
  profileRelativePath,
  socialRelativePath,
} from "../../../helpers/relativePath";
import { handleKeyDown } from "../../../helpers/helperFunction";
import Logo from "./Logo";
import { useAppDispatch } from "@src/app/hooks/hook";
import { loginDetails } from "@src/app/reducers/authReducer/Login/loginAction";
import * as Yup from "yup";
import usePolicyModal from "../../PrivacyPolicies/usePolicyModal";
import PolicyModal from "../../PrivacyPolicies/PolicyModal";

const OTPScreen = () => {
  const { saveAuth, setCurrentUser } = useAuth();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [showResendBtn, setShowResendBtn]: any = useState();
  const [timerRunning, setTimerRunning] = useState(true);
  const [counter, setCounter] = useState(30);
  const { activePolicy, openPolicyModal, closePolicyModal, policyTitle, PolicyComponent } = usePolicyModal();

  const dispatch = useAppDispatch();


  // For OPT Resend Timer
  useEffect(() => {
    let intervalId: any;
    if (timerRunning) {
      intervalId = setInterval(() => {
        setCounter((prevCounter) => prevCounter - 1);
      }, 1000);
    }
    if (counter === 0) {
      setTimerRunning(false);
      setCounter(30);
    }
    return () => clearInterval(intervalId);
  }, [counter, timerRunning]);


  // Handle Resend OTP Button
  const handleResendOTP = () => {
    // Clear OTP field and status message
    formik.setFieldValue("otp", "");
    formik.setStatus(undefined);
    requestOTP(location.state.mobileNumber, true)
      .then(({ data: { result } }) => {
        setLoading(false);
        localStorage.setItem("mobileNo", location.state.mobileNumber);
        setShowResendBtn(null);
        navigate("/auth/otp", {
          state: {
            mobileNumber: location.state.mobileNumber,
          },
        });
      })
      .catch((err: any) => {
        formik.setStatus(
          err.response?.data?.message || "Something Went Wrong"
        );
        setLoading(false);
      });

    setTimerRunning(true);
    setCounter(30);
  }

  const initialValues = {
    otp: "",
  };

  const validationSchema = Yup.object().shape({
    otp: Yup.string().required("OTP is required"),
  });
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (
      values,
      { setStatus, setSubmitting, status, resetForm }: any
    ) => {
      setLoading(true);
      location.state.mobileNumber &&
        verifyLoginOTP(location.state.mobileNumber, values.otp)
          .then((res: any) => {
            setLoading(false);
            setCurrentUser(res.data);
            dispatch(loginDetails());
            res?.data && saveAuth(res.data);
            localStorage.setItem(
              "role",
              res.data.data.roleAndPermissions.roleName
            );
            navigate(
              res?.data?.data?.roleAndPermissions?.roleName === "Admin"
                ? adminRelativePath("")
                : homeRelativePath()
            );
            localStorage.removeItem("mobileNo");
          })
          .catch((error: any) => {
            setLoading(false);
            setSubmitting(false);
            setStatus(error?.response?.data?.message?.includes("not match") ? "Invalid OTP" :
              error?.response?.data?.message.includes("Resend OTP") ? "OTP Expired" : "InCorrect OTP");
            setShowResendBtn(error.response?.data?.message);
          });
    },
  });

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
              className="form w-100 fv-plugins-bootstrap5 fv-plugins-framework mb-10"
              noValidate
              id="kt_login_password_reset_form"
              onSubmit={formik.handleSubmit}
            >
              <div className="text-start mb-10">
                <h1
                  className="text-dark mb-3 fs-3x"
                  data-kt-translate="sign-in-title"
                >
                  One Time Password
                </h1>
              </div>

              {formik.status && (
                <div className="alert alert-danger  mb-10">
                  <div className="alert-text">{formik.status}</div>
                </div>
              )}

              <div className="fv-row mb-10">
                <input
                  autoFocus
                  type="string"
                  placeholder="OTP"
                  autoComplete="off"
                  className={"form-control bg-transparent"}
                  {...formik.getFieldProps("otp")}
                  onKeyDown={handleKeyDown}
                  onChange={(e: any) => {
                    formik.setFieldValue("otp", e.target.value);
                    formik.setStatus(undefined);
                  }}
                />
              </div>

              <div className="d-flex flex-wrap justify-content-start pb-lg-0">
                <button
                  type="submit"
                  id="kt_sign_up_submit"
                  className="btn btn-primary me-4"
                  disabled={formik.isSubmitting || showResendBtn?.includes("Resend OTP")}
                >
                  {!loading && (
                    <span className="indicator-label">
                      {"Sign in"}
                    </span>
                  )}
                  {loading && (
                    <span
                      className="indicator-progress"
                      style={{ display: "block" }}
                    >
                      {PLEASE_WAIT}
                    </span>
                  )}
                </button>

                <Link to="/auth/login-with-otp">
                  <button type="button" className="btn btn-light me-4">
                    Cancel
                  </button>
                </Link>

                <button
                  type="button"
                  className="btn btn-light"
                  onClick={handleResendOTP}
                  disabled={timerRunning}
                >
                  Resend OTP {timerRunning && `(${counter})`}
                </button>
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
        className="d-none d-lg-flex flex-lg-row-fluid w-50 bgi-size-cover bgi-position-y-center bgi-position-x-start bgi-no-repeat"
        style={{ backgroundImage: `url(/media/auth/auth-bg.png)` }}
      ></div>
    </>
  );
};

export default OTPScreen;
