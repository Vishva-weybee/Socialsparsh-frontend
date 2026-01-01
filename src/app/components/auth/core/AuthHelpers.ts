import {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosStatic,
} from "axios";
import { createCookie, deleteCookie, getCookie } from "../../../helpers/helperFunction";
import { AuthModel } from "./_models";

const AUTH_LOCAL_STORAGE_KEY = "kt-auth-react-v";
const AUTH_TIMEOUT_IN_MINUTES = 1440;
const AUTH_COOKIE_KEY = "social-auth-token";
const AUTH_ROLE = "role";
const MODULE = "module";

const getAuth = (): AuthModel | undefined => {
  if (!localStorage) {
    return;
  }

  // const lsValue: any | null = localStorage.getItem(AUTH_LOCAL_STORAGE_KEY);
  // if (!lsValue && !lsValue?.data) {
  //   return
  // }
  const lsValue: any | null = getCookie(AUTH_COOKIE_KEY);
  if (!lsValue || lsValue == "") {
    // navigate to loginScreen
    if (window.location.hash != "#/auth" && window.location.hash != "") {
      window.location.href = "/";
    }
    return;
  }
  if (lsValue != "") {
    localStorage.setItem(AUTH_LOCAL_STORAGE_KEY, lsValue);
  }
  return lsValue;
  /*
  try {
    const auth: AuthModel = JSON.parse(lsValue) as AuthModel
    if (auth && auth.data) {
      // You can easily check auth_token expiration also
      return auth.data
    }
  

  } catch (error) {
    console.error('AUTH LOCAL STORAGE PARSE ERROR', error)
  }
  */
};

const setAuth = (auth: any) => {
  // const setAuth = (auth: AuthModel) => {

  if (!localStorage) {
    return;
  }

  try {
    localStorage.setItem(AUTH_LOCAL_STORAGE_KEY, auth.token);
    localStorage.setItem(AUTH_ROLE, auth.role);
    // localStorage.setItem(MODULE, auth.moduleNames)
    createCookie(AUTH_COOKIE_KEY, auth.token, AUTH_TIMEOUT_IN_MINUTES);
    getRole();
  } catch (error) {}
};

const getRole = () => {
  const roles = localStorage.getItem(AUTH_ROLE);

  return roles;
};

const removeItems = [AUTH_LOCAL_STORAGE_KEY, "onboardDetails", "onBoardStep"];

const removeAuth = () => {
  if (!localStorage) {
    return;
  }
  try {
    removeItems.map((item) => {
      localStorage.removeItem(item);
    });

    deleteCookie(AUTH_COOKIE_KEY);
    deleteCookie("expiration_time");
  } catch (error) {}
};

function isTokenExpired() {
  const cookieTime = new Date(getCookie("expiration_time"));
  const currentTime = new Date();

  if (currentTime > cookieTime) {
    return true;
  } else {
    return false;
  }
}

export function setupAxios(axios: AxiosStatic) {
  axios.interceptors.request.use(
    // async (config: { headers: { Authorization: string } }) => {
    (config: AxiosRequestConfig): AxiosRequestConfig => {
      config.headers = { Accept: "application/json" };
      const auth = getAuth();
      if (auth && config.headers) {
        config.headers.Authorization = `Bearer ${auth}`;
      }
      // const cancelToken = axios.CancelToken.source()
      // const timeoutId = setTimeout(
      //   () => cancelToken.cancel("TIMEOUT"),8000)
      const abortController = new AbortController();
      const timeoutId = setTimeout(() => abortController.abort(), 10000000000);
      return {
        ...config,
        timeoutId,
        signal: abortController.signal,
      } as AxiosRequestConfig;
      // return config
    },
    (err: any) => Promise.reject(err)
  );

  axios.interceptors.response.use(
    (response: AxiosResponse<any, any>) => {
      // If the response status is between 200 and 299, it means the request was successful
      return response;
    },
    (error: AxiosError) => {
      // If the response status is 401, it might indicate an expired token
      if (error.response && error.response.status === 401) {
        // window.location.href = "/logout";
        // Perform token refresh or logout/re-authenticate logic here
        // Example: redirect to login page or refresh the authentication token
        if (isTokenExpired()) {
          window.location.href = "/logout";
        }
        console.log("Token expired. Redirecting to login page.");
        if(window.isNative)
        {
          window.location.href = "/logout";
        }
      }

      // If the error is not related to token expiration, pass it through
      return Promise.reject(error);
    }
  );
}

export { getAuth, setAuth, removeAuth, getRole, AUTH_LOCAL_STORAGE_KEY };
