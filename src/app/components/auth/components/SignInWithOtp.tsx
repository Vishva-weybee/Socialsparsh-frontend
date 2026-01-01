import { useState } from "react";
import { PLEASE_WAIT } from "../../../helpers/GlobalConstants";
import * as Yup from "yup";
import { useFormik } from "formik";
import { requestOTP } from "../core/_requests";
import { useLocation, useNavigate } from "react-router";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { handleKeyDown } from "../../../helpers/helperFunction";
import Logo from "./Logo";
import PhoneInput from "react-phone-input-2";
import { countryCodes } from "@src/app/helpers/globalVariables";
import usePolicyModal from "../../PrivacyPolicies/usePolicyModal";
import PolicyModal from "../../PrivacyPolicies/PolicyModal";
const SignInWithOtp = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { activePolicy, openPolicyModal, closePolicyModal, policyTitle, PolicyComponent } = usePolicyModal();

  const initialValues = {
    phoneNumber: localStorage.getItem("mobileNo") || "",
  };

  const phoneNumberSchema = Yup.object().shape({
    phoneNumber: Yup.string()
      // .matches(/^[0-9]{10}$/, "Mobile number is not valid")
      .required("Mobile number is required"),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: phoneNumberSchema,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: (values, { setStatus, setSubmitting }) => {
      setLoading(true);
      requestOTP(values.phoneNumber, true)
        .then(({ data: { result } }) => {
          setLoading(false);
          localStorage.setItem("mobileNo", values.phoneNumber);
          navigate("/auth/otp", {
            state: {
              mobileNumber: values.phoneNumber,
            },
          });
        })
        .catch((err: any) => {
          const errorMessage = err.response?.data?.message || "Something Went Wrong";
          // Split the error message by comma
          const errorMessages = errorMessage.split(",").map((msg: any) => msg.trim());
          setStatus(errorMessages);
          setLoading(false);
          setSubmitting(false);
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
                  className="text-dark fs-3x"
                  data-kt-translate="sign-in-title"
                >
                  Sign in with OTP
                </h1>
              </div>

              {formik.status && (
                <div className="alert alert-danger mb-10">
                  <div className="alert-text">
                    {formik.status.map((msg: string, index: number) => (
                      <div key={index}>{msg}</div> // Each message is displayed on a new line
                    ))}
                  </div>
                </div>
              )}

              <div className="fv-row mb-10">
                <PhoneInput
                  onlyCountries={countryCodes}
                  country={"in"}
                  value={formik.values.phoneNumber}
                  onChange={(phone) => {
                    formik.setStatus(undefined);
                    formik.setFieldValue("phoneNumber", phone);
                    formik.setFieldError("phoneNumber", "");
                  }}
                  inputClass={clsx(
                    `form-control bg-transparent ${formik.touched.phoneNumber && formik.errors.phoneNumber
                      ? "is-invalid"
                      : "input-mobile"
                    }`
                  )}
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                    if (e.key === "Enter" || e.keyCode === 13) {
                      formik.submitForm();
                    }
                  }}
                  placeholder="Mobile Number"
                  inputStyle={{
                    width: "100%",
                    padding: ".775rem 1rem .775rem 60px",
                    border: `1px solid ${formik.touched.phoneNumber && formik.errors.phoneNumber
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
                  type="number"
                  placeholder="Mobile Number"
                  autoComplete="off"
                  className={clsx("form-control bg-transparent ", {
                    "is-invalid":
                      formik.touched.phoneNumber && formik.errors.phoneNumber,
                  })}
                  {...formik.getFieldProps("phoneNumber")}
                  onKeyDown={handleKeyDown}
                  onChange={(e: any) => {
                    formik.setStatus(undefined);
                    formik.setFieldValue("phoneNumber", e.target.value);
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

              <div className="d-flex flex-wrap justify-content-start pb-lg-0">
                <button
                  type="submit"
                  id="kt_sign_up_submit"
                  className="btn btn-primary me-4"
                  disabled={formik.isSubmitting}
                >
                  {!loading && (
                    <span className="indicator-label">{"Send OTP"}</span>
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
                <Link to="/auth/login" onClick={() => localStorage.setItem("mobileNo", formik.values.phoneNumber)}>
                  <button type="button" className="btn btn-light">
                    Cancel
                  </button>
                </Link>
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

export default SignInWithOtp;
