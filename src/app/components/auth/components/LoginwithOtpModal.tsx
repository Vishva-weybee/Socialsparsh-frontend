import { loginDetails } from "@src/app/reducers/authReducer/Login/loginAction";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import { PLEASE_WAIT } from "../../../helpers/GlobalConstants";
import { ON_BOARDING } from "../../../helpers/RoutesConstant";
import {
  blockInvalidChar,
  useScreenWidth,
} from "../../../helpers/helperFunction";
import {
  hideOtp,
  mobileVerfiyAction,
  otpVerfiyAction,
} from "../../../reducers/authReducer/OtpVerify/optVerfiyAction";
import { useAuth } from "../core/Auth";

export interface props {
  verifyOtp: Function;
  verifyMobile: Function;
  loadingOtpStatus: boolean;
  loadingMobileStatus: boolean;
  errOptStatus: any;
  errMobileStatus: any;
  resOtpStatus: any;
  resMobileStatus: any;
  timerRunning: any;
  setTimerRunning: any;
  getLoginDetails: Function;
  formik: any;
  show: boolean;
  cancelFunc?: Function;
  optVerfiy?: any;
  hideOtpPopup: any;
}

const LoginwithOtpModal: React.FC<props> = ({
  formik,
  verifyOtp,
  loadingOtpStatus,
  errOptStatus,
  resOtpStatus,
  show,
  verifyMobile,
  loadingMobileStatus,
  errMobileStatus,
  resMobileStatus,
  cancelFunc,
  optVerfiy,
  hideOtpPopup,
  setTimerRunning,
  timerRunning,
  getLoginDetails,
}) => {
  const { saveAuth, setCurrentUser } = useAuth();
  const screenWidth = useScreenWidth();
  const navigate = useNavigate();

  const [counter, setCounter] = useState(30);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (resOtpStatus.success == true) {
      try {
        // register(formik.values).then((tokenInfo: any) => {
        saveAuth(resOtpStatus);
        setCurrentUser(resOtpStatus);
        getLoginDetails();
        navigate(ON_BOARDING);
        localStorage.removeItem("mobileNo");
        // });
      } catch (error: any) {
        saveAuth(undefined);
      }
    }
  }, [resOtpStatus, loadingOtpStatus]);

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

  const onSubmit = () => {
    formik.setTouched({ mobileOtp: true });

    if (formik.values.mobileOtp.length) {
      verifyOtp({ ...formik.values, type: "phonenumber" }, setError);
    }
  };

  const onResendOTP = () => {
    verifyMobile(formik.values, "PhoneNumber", () => {});
    formik.setFieldValue("mobileOtp", "");
    formik.setTouched({ mobileOtp: false });
    setTimerRunning(true);
  };

  return (
    <Modal show={show} backdrop="static" keyboard={false} onHide={() => {}}>
      <>
        <div className="modal-body pt-10 px-10">
          <div className="">
            <label className="form-label text-dark mb-3 fs-2x">One Time Password</label>
            <input
              type="number"
              className={clsx("form-control")}
              placeholder="OTP"
              maxLength={6}
              name="mobileOtp"
              {...formik.getFieldProps("mobileOtp")}
              onKeyDown={(e: any) => {
                blockInvalidChar(e);
                if (e.key == "Enter") {
                  onSubmit();
                }
              }}
              onChange={(e: any) => {
                formik.setFieldValue("mobileOtp", e.target.value);
                setError("");
              }}
            />
            {formik.touched.mobileOtp && formik.errors.mobileOtp && (
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">
                  <span role="alert">{formik.errors.mobileOtp}</span>
                </div>
              </div>
            )}

            {error && (
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">
                  <span role="alert">{error}</span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div
          className={`modal-footer  flex-nowrap ${
            screenWidth < 575 ? "justify-content-end" : ""
          }`}
        >
          <button
            type="button"
            className={` ${
              screenWidth < 575 ? "btn-sm" : ""
            } btn btn-light btn-active-light-primary`}
            onClick={() => {
              hideOtpPopup();
              formik.setFieldValue("mobileOtp", "");
            }}
          >
            Cancel
          </button>

          <button
            type="button"
            className={`${
              screenWidth < 575 ? "btn-sm" : ""
            } btn btn-light btn-active-light-primary`}
            // onClick={() => {
            //   verifyMobile(formik.values, "PhoneNumber", () => {});
            //   formik.setFieldValue("mobileOtp", "");
            //   formik.setTouched({ mobileOtp: false });
            //   setTimerRunning(true);
            // }}
            onClick={onResendOTP}
            disabled={timerRunning}
          >
            Resend OTP {timerRunning && `(${counter})`}
          </button>

          <button
            type="submit"
            className={`${screenWidth < 575 ? "btn-sm" : ""} btn btn-primary`}
            disabled={loadingOtpStatus || formik.isInvalid}
            // onClick={() => {
            //   if (formik.values.mobileOtp.length) {
            //     verifyOtp({ ...formik.values, type: "phonenumber" }, setError);
            //   }
            // }}
            onClick={onSubmit}
          >
            {!loadingOtpStatus ? "Submit" : PLEASE_WAIT}
          </button>
        </div>
      </>
    </Modal>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingOtpStatus: state.optVerfiyReducer.loading,
    errOptStatus: state.optVerfiyReducer.error,
    resOtpStatus: state.optVerfiyReducer.result,

    loadingMobileStatus: state.mobileVerfiyReducer.loading,
    errMobileStatus: state.mobileVerfiyReducer.error,
    resMobileStatus: state.mobileVerfiyReducer.res,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    verifyOtp: (phoneNumber: any, setError: any) =>
      dispatch(otpVerfiyAction(phoneNumber, setError)),
    verifyMobile: (phoneNumber: any, type: any, callback: Function) =>
      dispatch(mobileVerfiyAction(phoneNumber, type, callback)),
    hideOtpPopup: () => dispatch(hideOtp()),
    getLoginDetails: async () => await dispatch(loginDetails()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LoginwithOtpModal);
