import { useState } from "react";
import { PLEASE_WAIT } from "../../../helpers/GlobalConstants";
import * as Yup from "yup";
import { useFormik } from "formik";
import { requestOTP } from "../core/_requests";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { handleKeyDown } from "../../../helpers/helperFunction";

const initialValues = {
  phoneNumber: "",
};

const phoneNumberSchema = Yup.object().shape({
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number is not valid")
    .required("Mobile number is required"),
});

const OTPInput = () => {
  const [loading, setLoading] = useState(false);
  const [hasErrors, setHasErrors] = useState<boolean | undefined>(undefined);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues,
    validationSchema: phoneNumberSchema,
    onSubmit: (values, { setStatus, setSubmitting }) => {
      setLoading(true);
      setHasErrors(undefined);

      requestOTP(values.phoneNumber, true)
        .then(({ data: { result } }) => {
          setHasErrors(false);
          setLoading(false);
          navigate("/auth/otp", {
            state: {
              mobileNumber: values.phoneNumber,
            },
          });
        })
        .catch((err: any) => {
          setHasErrors(true);
          setLoading(false);
          setSubmitting(false);
          setStatus("The input is incorrect");
        });
    },
  });

  return (
    <>
      <div className="col-md-6">
        <div className="mb-4">
          <span className="head6 text-gray-700">Sign in with OTP</span>
        </div>
        <form
          className="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
          noValidate
          id="kt_login_password_reset_form"
          onSubmit={formik.handleSubmit}
        >
          {hasErrors === true && (
            <div className="alert alert-danger mb-10">
              <div className="alert-text">
                Please provide your registered Phone Number.
              </div>
            </div>
          )}
          <div className="fv-row mb-8 col-lg-8">
            <input
              type="number"
              placeholder="Mobile Number"
              autoComplete="off"
              className={clsx(
                "form-control bg-transparent ",
                {
                  "is-invalid":
                    formik.touched.phoneNumber && formik.errors.phoneNumber,
                },
                {
                  "is-valid":
                    formik.touched.phoneNumber && !formik.errors.phoneNumber,
                }
              )}
              // className={"form-control bg-transparent"}
              {...formik.getFieldProps("phoneNumber")}
              onKeyDown={handleKeyDown}
            />
            {formik.touched.phoneNumber && formik.errors.phoneNumber && (
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">
                  <span role="alert">{formik.errors.phoneNumber}</span>
                </div>
              </div>
            )}
          </div>

          <div className="d-flex flex-wrap justify-content-start pb-lg-0">
            <button
              type="submit"
              id="kt_sign_up_submit"
              className="btn btn-lg btn-primary me-4"
              disabled={formik.isSubmitting || !formik.isValid}
            >
              {!loading && <span className="indicator-label">{"Sign in"}</span>}
              {loading && (
                <span
                  className="indicator-progress"
                  style={{ display: "block" }}
                >
                  {PLEASE_WAIT}
                </span>
              )}
            </button>
            <Link to="/auth/login">
              <button type="button" className="btn btn-light">
                Cancel
              </button>
            </Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default OTPInput;
