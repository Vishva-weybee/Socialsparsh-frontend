import axios from "axios";
import { VERIFY_OTP, VERIFY_USER } from "../../../components/auth/core/_requests";

export const mobileVerfiyService = async (values: any, type: any) => {
  // const formData = new FormData();
  // formData.append("source", mobileNo);
  //TODO: remove form data and send password to store user in DB
  const res = await axios.post(VERIFY_USER, values, {
    params: { type: type },
  });

  return res;
};

export const otpVerfiyService = async (values: any) => {
  // const formData = new FormData();
  // formData.append("source", mobile);

  const res = await axios.post(VERIFY_OTP, values, {
    params: { otp: values.mobileOtp },
  });

  return res;
};
