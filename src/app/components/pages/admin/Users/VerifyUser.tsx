import React, { useEffect, useState } from "react";
import {
  getUserStatus,
  verifyUserStatus,
} from "../../../../services/admin/user";
import { useFormik } from "formik";
import { showToastSuccessMessage } from "../../card/helper";

type Props = { id: string | undefined; setUserStatus: Function };

export default function VerifyUser({ id, setUserStatus }: Props) {
  const [status, setStatus] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      status: false,
    },
    onSubmit: (values) => {
      formik.setSubmitting(true);
      if (values.status === true) {
        verifyUserStatus(id)
          .then((res) => {
            setStatus(res.data.data);
            setUserStatus(2);
            showToastSuccessMessage("User Verified");
          })
          .finally(() => {
            formik.setSubmitting(false);
          });
      }
    },
  });
  useEffect(() => {
    if (id) {
      getUserStatus(id)
        .then((res) => {
          if (res.data.success) {
            setStatus(res.data.data);
            setUserStatus(res.data.data);
            formik.setFieldValue("status", res.data.data > 1);
          }
        })
        .catch((e) => console.log(e))
        .finally(() => setIsLoading(false));
    }
  }, [id]);

  return status === 1 ? (
    <form onSubmit={formik.handleSubmit}>
      <div className="container-xxl">
        <div className="card mb-5 mb-xl-10" id="kt_profile_details_view">
          <div className="card-header">
            <div className="card-title m-0">
              <h3 className="fw-bold m-0">User Status</h3>
            </div>
          </div>

          <div className="card-body p-9">
            <div className="row mb-0">
              <div className="py-2">
                <div className="d-flex flex-stack">
                  <div className="d-flex">
                    <div className="d-flex flex-column">
                      <span className="fs-5 text-dark  fw-bold">
                        Verify User
                      </span>
                      {/* <div className="fs-6 fw-semibold text-gray-400">
                    when not getting OTP
                  </div> */}
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    {!isLoading && (
                      <div className="form-check form-check-solid form-check-custom form-switch">
                        <input
                          className="form-check-input w-45px h-30px"
                          type="checkbox"
                          id="otpswitch"
                          name="status"
                          onChange={formik.handleChange}
                          //  value={formik.values.email}
                          checked={formik.values.status}
                          //   onChange={(e) => setIsOtpVerified(e.target.checked)}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="otpswitch"
                        ></label>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-footer d-flex justify-content-end py-6 px-9">
            <button
              type="submit"
              className="btn btn-primary"
              id="kt_account_profile_details_submit"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </form>
  ) : (
    <></>
  );
}
