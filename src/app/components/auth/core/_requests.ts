import axios from "axios";
import { UserModel } from "./_models";
import {
  AUTH_BASE_URL,
  SOCIAL_API_URL_SOCIAL_CHANNELS,
} from "../../../helpers/config";

const API_URL = AUTH_BASE_URL;
const SocialCRM_URL = SOCIAL_API_URL_SOCIAL_CHANNELS;

export const GET_USER_BY_ACCESSTOKEN_URL = `${API_URL}/verify_token`;
export const LOGIN_URL = `${API_URL}/Login`;
export const REGISTER_URL = `${API_URL}/Signup`;
export const REQUEST_PASSWORD_URL = `${API_URL}/ForgotPassword`;
export const RESET_PASSWORD_URL = `${API_URL}/ResetPassword`;
export const CHANGE_PASSWORD_URL = `${API_URL}/ChangePassword`;
// export const LOGIN_WITH_FACEBOOK = `${API_URL}/FacebookLogin`;
export const FACEBOOK_PAGE_AND_TOKEN = `${SocialCRM_URL}/FBPagesAndTokens`;
export const LINKEDIN_TOKEN = `${SocialCRM_URL}/ConnectLinkedInAccount`;
export const GET_ALL_ACCOUNTS = `${SocialCRM_URL}/SocialAccountList`;
export const REQUEST_LOGIN_OTP = `${API_URL}/VerifyPhoneNumber`;
export const VERIFY_USER = `${API_URL}/VerifyUser`;
export const VERIFY_OTP = `${API_URL}/VerifyOTP`;

// Server should return AuthModel
export function login(values: object) {
  return axios.post(LOGIN_URL, values);
}

const loginWithFacebook = (token: any, idToken: any, rememberMe: boolean) => {
  return axios.post(LOGIN_URL, {
    type: "facebook",
    accessToken: token,
    userId: idToken,
    rememberMe: rememberMe,
  });
};

// Server should return AuthModel
// export function register(
//   email: string,
//   firstname: string,
//   lastname: string,
//   password: string,
//   password_confirmation: string
// ) {
//   return axios.post(REGISTER_URL, {
//     email: email,
//     firstName: firstname,
//     lastName: lastname,
//     password: password,
//     confirmPassword: password_confirmation,
//   })
// }
export function register(values: any) {
  return axios
    .post(REGISTER_URL, values)
    .then((response) => response.data)
    .catch((error) => {
      const errorMessage = error.response.data.error.errorMessage;
      throw new Error(errorMessage);
    });
}

export function resetPassword(
  password: string,
  passwordConfirmation: string,
  token: string,
  userId: any
) {
  return axios
    .post(RESET_PASSWORD_URL, {
      newPassword: password,
      confirmPassword: passwordConfirmation,
      token: token,
      userId: userId,
    })
    .then((response) => response.data)
    .catch((error) => {
      const errorMessage = error.response.data.error.errorMessage;
      throw new Error(errorMessage);
    });
}
export function changePassword(newPassword: string, confirmPassword: string) {
  return axios
    .post(CHANGE_PASSWORD_URL, {
      // currentPassword: currentPassword,
      newPassword: newPassword,
      confirmPassword: confirmPassword,
    })
    .then((response) => response.data)
    .catch((error) => {
      const errorMessage = error.response.data.error.errorMessage;
      throw new Error(errorMessage);
    });
}

// Server should return object => { result: boolean } (Is Email in DB)
export function requestPassword(email: string) {
  return axios.post<{ result: boolean }>(
    `${REQUEST_PASSWORD_URL}?email=${email}`
  );
}

// export function requestOTP(phoneNumber: string, isLogin:boolean){
//     return axios.post(REQUEST_OTP, {
//       phoneNumber: phoneNumber,
//       isLogin:isLogin
//     })
//     .then(response => response.data)
//     .catch(error => {
//       const errorMessage = error.response.data.error.errorMessage;
//       throw new Error(errorMessage);
//     });
// }
export function requestOTP(phoneNumber: string, isLogin: boolean) {
  // const formData = new FormData();
  // formData.append("phonenumber", phoneNumber);
  const formData = { phonenumber: phoneNumber };
  return axios.post(REQUEST_LOGIN_OTP, formData, {
    params: {
      isLogin: isLogin,
    },
  });
}
export function verifyLoginOTP(phoneNumber: string, otp: any) {
  return axios.post(LOGIN_URL, {
    type: "phonenumber",
    phoneNumber: phoneNumber,
    password: otp,
  });
}

export function getUserByToken(token: string) {
  return axios.post<UserModel>(GET_USER_BY_ACCESSTOKEN_URL, {
    api_token: token,
  });
}
export function verifyUser(mobileNo: any, type: any) {
  const formData = new FormData();
  formData.append("source", mobileNo);

  return axios.post(VERIFY_USER, formData, {
    params: {
      type: type,
    },
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
export function verifyOTP(email: any, otp: any) {
  const formData = new FormData();
  formData.append("source", email);

  return axios.post(VERIFY_OTP, formData, {
    params: {
      otp: otp,
    },
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export function loginWithGoogle(token: any) {
  return axios.post(LOGIN_URL, {
    type: "google",
    accessToken: token,
  });
}
