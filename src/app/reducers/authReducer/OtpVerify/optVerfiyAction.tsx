import moment from "moment";
import {
  MOBILE_VERFIY_FAILURE,
  MOBILE_VERFIY_OTP,
  MOBILE_VERFIY_OTP_SHOW,
  MOBILE_VERFIY_REQUEST,
  MOBILE_VERFIY_SUCCESS,
  OTP_VERFIY_FAILURE,
  OTP_VERFIY_REQUEST,
  OTP_VERFIY_SUCCESS,
} from "../actionTypes";
import { mobileVerfiyService, otpVerfiyService } from "./optVerfiyService";
import ReactGA from "react-ga4";

const Request = (type: string) => {
  return {
    type: type,
  };
};
const Success = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
export const Failure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const mobileVerfiyAction = (
  values: any,
  type: any,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(Request(MOBILE_VERFIY_REQUEST));
    await mobileVerfiyService(values, type).then(
      (result: any) => {
        dispatch(Success(MOBILE_VERFIY_SUCCESS, result.data));
        callback();
      },
      (error: any) => {
        dispatch(
          Failure(
            MOBILE_VERFIY_FAILURE,
            error?.response?.data?.error?.errorMessage
          )
        );
      }
    );
  };
};
export const hideOtp = () => {
  return async (dispatch: any) => {
    dispatch(Request(MOBILE_VERFIY_OTP));
  };
};
export const showOtp = () => {
  return async (dispatch: any) => {
    dispatch(Request(MOBILE_VERFIY_OTP_SHOW));
  };
};

export const otpVerfiyAction = (mobile: any, setError?: any) => {
  return async (dispatch: any) => {
    dispatch(Request(OTP_VERFIY_REQUEST));
    await otpVerfiyService(mobile).then(
      async (result: any) => {
        ReactGA.set({
          userId: result.data.data.userName,
        });
        ReactGA.event("register", {
          category: "Account",
          label: moment(),
          number: result.data.data.userName,
        });
        await dispatch(Success(OTP_VERFIY_SUCCESS, result.data));
        dispatch(hideOtp());
      },
      (error: any) => {
        dispatch(
          Failure(
            OTP_VERFIY_FAILURE,
            error?.response?.data?.error?.errorMessage
          )
        );
        setError && setError(error?.response?.data?.error?.errorMessage);
      }
    );
  };
};
