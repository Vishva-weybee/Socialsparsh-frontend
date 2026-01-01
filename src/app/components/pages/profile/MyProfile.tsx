import { Dispatch, useState } from "react";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import {
  IUpdatePassword,
  updatePassword,
} from "./components/settings/SettingsModel";
import * as Yup from "yup";
import { CANCEL, PLEASE_WAIT } from "../../../helpers/GlobalConstants";
import { changePassword } from "../../auth/core/_requests";
import { loginDetails } from "../../../reducers/authReducer/Login/loginAction";
import { showToastMessageSuccess } from "../../../helpers/helperFunction";
import InputPass from "../../commomComponent/common/InputPass";

const MyProfile = () => {
  const [showPasswordForm, setPasswordForm] = useState<boolean>(false);
  const dispatch: Dispatch<any> = useDispatch();

  const validationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .required("New Password is required")
      .min(6, "Password must be at least 6 characters long"),
    // .matches(
    //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).+$/,
    //   "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character"
    // ),

    confirmPassword: Yup.string()
      .required("Password confirmation is required")
      .oneOf([Yup.ref("newPassword")], "Passwords must match"),
  });

  const formik = useFormik<IUpdatePassword>({
    initialValues: updatePassword,
    validationSchema,
    onSubmit: async (values, { setStatus, setSubmitting, resetForm }) => {
      try {
        const tokenInfo = await changePassword(
          values.newPassword,
          values.confirmPassword
        );
        showToastMessageSuccess(tokenInfo.message);
        setPasswordForm(false);
        resetForm();
        dispatch(loginDetails());
        setSubmitting(true);
      } catch (error: any) {
        const errorMessage =
          error.response?.data?.error?.errorMessage ||
          error.message ||
          "Something went wrong.";
        setStatus(errorMessage);
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="container-xxl">
      <div className="card mt-5">
        <div className="card-header">
          <div className="card-title m-0">
            <h3 className="fw-bold m-0">Change Password</h3>
          </div>
        </div>

        <div className="card-body">
          <div className="d-flex flex-wrap align-items-center">
            {!showPasswordForm && (
              <>
                <div>
                  <div className="fs-6 fw-bolder mb-1">Password</div>
                  <div className="fw-bold text-gray-600">************</div>
                </div>
                <div className={"ms-auto"}>
                  <button
                    onClick={() => {
                      setPasswordForm(true);
                    }}
                    className="btn btn-light btn-active-light-primary"
                  >
                    Change Password
                  </button>
                </div>
              </>
            )}

            {showPasswordForm && (
              <div className={"flex-row-fluid"}>
                <form
                  onSubmit={formik.handleSubmit}
                  className="form"
                  noValidate
                >
                  <div className="row">
                    <div className="col-lg-6 mb-lg-0 mb-6">
                      <div className="fv-row mb-lg-0 mb-4">
                        <label
                          htmlFor="newpassword"
                          className="form-label fs-6 fw-bold mb-3 required"
                        >
                          New Password
                        </label>

                        <InputPass
                          formik={formik}
                          fieldProp="newPassword"
                          placeholder="New Password"
                          touched={formik.touched.newPassword}
                          errors={formik.errors.newPassword}
                          className={"form-control form-control-solid"}
                          isInvalid={"inValidBorder"}
                          isValid="validBorder"
                        />

                        {formik.touched.newPassword &&
                          formik.errors.newPassword && (
                            <div className="fv-plugins-message-container">
                              <div className="fv-help-block">
                                {formik.errors.newPassword}
                              </div>
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="fv-row mb-0">
                        <label
                          htmlFor="confirmpassword"
                          className="form-label fs-6 fw-bold mb-3 required"
                        >
                          Confirm New Password
                        </label>

                        <InputPass
                          formik={formik}
                          fieldProp="confirmPassword"
                          placeholder="Confirm Password"
                          touched={formik.touched.confirmPassword}
                          errors={formik.errors.confirmPassword}
                          className={"form-control form-control-solid"}
                          isInvalid={"inValidBorder"}
                          isValid="validBorder"
                        />

                        {formik.touched.confirmPassword &&
                          formik.errors.confirmPassword && (
                            <div className="fv-plugins-message-container">
                              <div className="fv-help-block">
                                {formik.errors.confirmPassword}
                              </div>
                            </div>
                          )}
                      </div>
                    </div>
                  </div>

                  <div className="form-text mb-6 mt-0">
                    Password must be at least 6 characters long
                  </div>

                  <div className="d-flex justify-content-end pt-6">
                    <button
                      onClick={() => {
                        setPasswordForm(false);

                        formik.resetForm();
                      }}
                      id="kt_password_cancel"
                      type="button"
                      className="btn btn-light btn-active-light-primary me-4"
                    >
                      {CANCEL}
                    </button>
                    <button
                      id="kt_password_submit"
                      type="submit"
                      className="btn btn-primary px-6"
                    >
                      {!formik.isSubmitting && "Change Password"}
                      {formik.isSubmitting && (
                        <span
                          className="indicator-progress"
                          style={{ display: "block" }}
                        >
                          {PLEASE_WAIT}
                          {/* Please wait...{" "}
                          <span className="spinner-border spinner-border-sm align-middle ms-2"></span> */}
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
