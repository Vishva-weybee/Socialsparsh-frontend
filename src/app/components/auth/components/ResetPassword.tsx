import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import clsx from "clsx";
import {
  customizeShowToastMessageSuccess,
  showToastMessageSuccess,
} from "../../../helpers/helperFunction";
import { resetPassword } from "../core/_requests";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../core/Auth";
import { PasswordMeterComponent } from "../../../../_metronic/assets/ts/components";

const initialValues = {
  password: "",
  changepassword: "",
  acceptTerms: false,
};
const registrationSchema = Yup.object().shape({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters long")
    .matches(
      // /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).+$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character"
    )
    .required("Password is required"),
  changepassword: Yup.string()
    .required("Password confirmation is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  // .when("password", {
  //   is: (val: string) => (val && val.length > 0 ? true : false),
  //   then: Yup.string().oneOf(
  //     [Yup.ref("password")],
  //     "Password and Confirm Password didn't match"
  //   ),
  // }),
  acceptTerms: Yup.bool().required("You must accept the terms and conditions"),
});

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  const [userId, setUserId] = useState("");
  const { saveAuth, setCurrentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location) {
      const searchParams = new URLSearchParams(location.search);
      const token = searchParams.get("token");
      const userId = searchParams.get("user_id");
      if (token) {
        const decodedToken = token.replaceAll(" ", "+");
        setToken(decodedToken);
      }
      userId && setUserId(userId);
    }
  }, [location]);

  const formik = useFormik({
    initialValues,
    validationSchema: registrationSchema,
    onSubmit: async (values, { setStatus, setSubmitting }) => {
      setLoading(true);
      try {
        const data = await resetPassword(
          values.password,
          values.changepassword,
          token && token,
          userId && userId
        );
        navigate("/auth/login");
        customizeShowToastMessageSuccess("Password reset successful");
      } catch (error: any) {
        saveAuth(undefined);
        setStatus(error.message);
        setSubmitting(false);
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    PasswordMeterComponent.bootstrap();
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const inputType = showPassword ? "text" : "password";

  return (
    <>
      <div className="mb-5">
        <img src="/media/logo/logo black.png" alt="img" />
      </div>
      <div className="row g-5 g-lg-6 mx-5">
        <div className="col-md-6">
          <div className="container-xl">
            <div className="mb-3">
              <span className="head2" style={{ color: "black" }}>
                Setup New Password
              </span>

              <div className="text-gray-500 fw-semibold fs-6">
                Have you already reset the password?
                <a href="/auth/login" className="link-primary fw-bold mx-2">
                  Sign in
                </a>
              </div>
            </div>
            <form
              className="form w-100"
              id="kt_new_password_form"
              onSubmit={formik.handleSubmit}
            >
              <div className="fv-row mb-8 mt-5" data-kt-password-meter="true">
                <div className="mb-1">
                  <div className="position-relative mb-3 col-lg-8">
                    <input
                      type={inputType}
                      placeholder="New Password"
                      autoComplete="off"
                      {...formik.getFieldProps("password")}
                      className={clsx(
                        "form-control bg-transparent",
                        {
                          "is-invalid":
                            formik.touched.password && formik.errors.password,
                        },
                        {
                          "is-valid":
                            formik.touched.password && !formik.errors.password,
                        }
                      )}
                    />
                    <div className="reset-password-eye-button">
                      <span
                        className="btn btn-icon position-absolute translate-middle end-0"
                        onClick={togglePasswordVisibility}
                      >
                        {showPassword ? (
                          <i className="bi bi-eye fs-2"></i>
                        ) : (
                          <i className="bi bi-eye-slash fs-2 "></i>
                        )}
                      </span>
                    </div>

                    {formik.touched.password && formik.errors.password && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">{formik.errors.password}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className="d-flex align-items-center mb-3 col-lg-8"
                    data-kt-password-meter-control="highlight"
                  >
                    <div className="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"></div>
                    <div className="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"></div>
                    <div className="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"></div>
                    <div className="flex-grow-1 bg-secondary bg-active-success rounded h-5px"></div>
                  </div>
                </div>

                <div className="text-muted">
                  Use 8 or more characters with a mix of letters, numbers &
                  symbols.
                </div>
              </div>

              <div className="fv-row mb-8 col-lg-8">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  autoComplete="off"
                  {...formik.getFieldProps("changepassword")}
                  className={clsx(
                    "form-control bg-transparent",
                    {
                      "is-invalid":
                        formik.touched.changepassword &&
                        formik.errors.changepassword,
                    },
                    {
                      "is-valid":
                        formik.touched.changepassword &&
                        !formik.errors.changepassword,
                    }
                  )}
                />
                {formik.touched.changepassword &&
                  formik.errors.changepassword && (
                    <div className="fv-plugins-message-container">
                      <div className="fv-help-block">
                        <span role="alert">{formik.errors.changepassword}</span>
                      </div>
                    </div>
                  )}
              </div>
              <div className="d-flex justify-content-start mb-10">
                <button
                  type="submit"
                  id="kt_sign_up_submit"
                  className="btn btn-lg btn-primary mb-5"
                  disabled={formik.isSubmitting}
                >
                  <span className="indicator-label">Submit</span>

                  <span className="indicator-progress">
                    Please wait...
                    <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
