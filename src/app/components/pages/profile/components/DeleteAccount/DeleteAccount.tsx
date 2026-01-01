/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from "react";
import { KTSVG } from "@src/_metronic/helpers";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import AlertModal from "@components/commomComponent/common/Modals/AlertModal";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import {
  deleteUserAction,
  verfiyPassProp,
  verfiyPasswordAction,
} from "@src/app/reducers/deleteUserAccReducer/deleteUserAction";
import { useAuth } from "@src/app/components/auth";
import {
  CANCEL,
  DELETING,
  PLEASE_WAIT,
} from "@src/app/helpers/GlobalConstants";
import { storeInterface } from "@src/app/modals/storeInterface";

const DeleteAccount: React.FC = () => {
  const dispatch = useAppDispatch();
  const { verifying, deleting } = useAppSelector((state: storeInterface) => ({
    deleting: state.deleteUserReducer.deleting,
    verifying: state.deleteUserReducer.verifying,
  }));

  const { logout } = useAuth();
  const [passwordType, setPasswordType] = useState("password");
  const [showModal, setShowModal] = useState(false);

  const togglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      return;
    }
    setPasswordType("password");
  };

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(6, "Minimum 6 symbols")
      .required("Confirm Password is required"),
  });

  const onSubmit = (values: verfiyPassProp) => {
    dispatch(verfiyPasswordAction(values, setShowModal));
  };

  const onDelete = () => {
    dispatch(
      deleteUserAction(() => {
        setShowModal(false);
        logout();
      })
    );
  };

  return (
    <div className="card mb-5 mb-xl-10">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h3 className="fw-bold m-0">Delete Account</h3>
        </div>
      </div>

      <div id="kt_account_deactivate" className="collapse show">
        <Formik
          initialValues={{ password: "" }}
          onSubmit={onSubmit}
          validationSchema={validationSchema}
        >
          {({ touched, errors }) => (
            <Form>
              <div className="card-body border-top p-9">
                <div className="notice d-flex bg-light-warning rounded border-warning border border-dashed mb-9 p-6">
                  <KTSVG
                    path="/media/icons/duotune/general/gen044.svg"
                    className="svg-icon-2tx svg-icon-warning me-4"
                  />

                  <div className="d-flex flex-stack flex-grow-1">
                    <div className="fw-bold">
                      <div className="fs-6 text-gray-600">
                        Your account will be deleted permanently. This action is
                        irreversible and all associated data will be permanently
                        removed from our system. Please be aware that this
                        includes all personal information, preferences, apps,
                        posts and updates tied to your account.
                        <br />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Confirm Password
                  </label>
                  <div className="position-relative col-lg-8 ">
                    <Field
                      type={passwordType}
                      placeholder={"Confirm Password"}
                      name="password"
                      className={`form-control bg-transparent ${
                        touched["password"] && errors["password"]
                          ? "is-invalid inValidBorder password-icon"
                          : ""
                      }`}
                    />
                    <span
                      className="position-absolute"
                      style={{ right: "16px", top: "13px" }}
                      onClick={togglePassword}
                    >
                      <i
                        className={`fas fa-eye${
                          passwordType === "password" ? "-slash" : ""
                        }`}
                      />
                    </span>
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name="password"
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-footer d-flex justify-content-end py-6 px-9">
                <button
                  id="kt_account_deactivate_account_submit"
                  type="submit"
                  className="btn btn-danger fw-bold"
                >
                  {verifying ? PLEASE_WAIT : "Delete Account"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      <AlertModal
        alertTitle="Delete Account?"
        alertType=""
        alertBody="Your account will be deleted permanently."
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        show={showModal}
        onHide={() => setShowModal(false)}
        isDelete
        confirmBtn={deleting ? DELETING : "Delete"}
        confirmFun={onDelete}
        cancelBtn={CANCEL}
        cancelFun={() => setShowModal(false)}
      />
    </div>
  );
};

export { DeleteAccount };
