import { showToastErrorMessage } from "@src/app/components/pages/card/helper";
import {
  ADD_BUSINESS_CAT_FAILURE,
  ADD_BUSINESS_CAT_REQUEST,
  ADD_BUSINESS_CAT_SUCCESS,
} from "../cmsReducers/actionTypes";
import {
  ADD_BRAND_INFO_FAILURE,
  ADD_BRAND_INFO_REQUEST,
  ADD_BRAND_INFO_SUCCESS,
  ADD_LOCATION_FAILURE,
  ADD_LOCATION_REQUEST,
  ADD_LOCATION_SUCCESS,
  GET_LOCATION_FAILURE,
  GET_LOCATION_REQUEST,
  GET_LOCATION_SUCCESS,
  GET_USER_LOCATION_FAILURE,
  GET_USER_LOCATION_REQUEST,
  GET_USER_LOCATION_SUCCESS,
} from "./actionTypes";
import {
  addBrandBillingService,
  addBrandInfoService,
  addBusinessCatService,
  getBrandInfoService,
  getLocationService,
  postLocationService,
  postUserLocationService,
} from "./onboardingService";
import { showToastMessageFailure } from "@src/app/helpers/helperFunction";

const Request = (type: string, method?: string) => {
  return {
    type: type,
    method: method && method,
  };
};
const Success = (
  type: string,
  data: object,
  method?: string,
  updateStore?: boolean
) => {
  return {
    type: type,
    payload: data,
    method: method && method,
    updateStore: updateStore && updateStore,
  };
};
const Failure = (type: string, error: string, method?: string) => {
  return {
    type: type,
    payload: error,
    method: method && method,
  };
};

export const addBusinessCatAction = (
  data: any,
  callback: Function,
  id?: any
) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_BUSINESS_CAT_REQUEST));
    await addBusinessCatService(data, id && id).then(
      (result: any) => {
        dispatch(Success(ADD_BUSINESS_CAT_SUCCESS, result.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_BUSINESS_CAT_FAILURE, error.message));
        showToastMessageFailure(error.response.data.message);
      }
    );
  };
};

export const getLocationAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_LOCATION_REQUEST));
    await getLocationService().then(
      (result: any) =>
        dispatch(Success(GET_LOCATION_SUCCESS, result.data.data)),
      (error: any) => {
        dispatch(Failure(GET_LOCATION_FAILURE, error.message));
      }
    );
  };
};

export const addLocationAction = (data: any, callback: any, id?: any) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_LOCATION_REQUEST));
    await postLocationService(data, id && id).then(
      (result: any) => {
        dispatch(Success(ADD_LOCATION_SUCCESS, result.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_LOCATION_FAILURE, error.message));
      }
    );
  };
};

export const getUserLocationAction = (id?: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_USER_LOCATION_REQUEST));
    await postUserLocationService(id && id).then(
      (result: any) =>
        dispatch(Success(GET_USER_LOCATION_SUCCESS, result.data)),
      (error: any) => {
        dispatch(Failure(GET_USER_LOCATION_FAILURE, error.message));
      }
    );
  };
};

export const addBrandInfoAction = (
  data: any,
  callback: Function,
  id?: any,
  updateStore = true
) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_BRAND_INFO_REQUEST, "post"));
    await addBrandInfoService(data, id && id).then(
      (result: any) => {
        dispatch(
          Success(ADD_BRAND_INFO_SUCCESS, result.data, "post", updateStore)
        );
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_BRAND_INFO_FAILURE, error.message, "post"));
        showToastErrorMessage(error.response.data.message);
      }
    );
  };
};

export const addBrandBillingAction = (
  data: any,
  callback: Function,
  id?: any,
  updateStore = true
) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_BRAND_INFO_REQUEST, "post"));
    await addBrandBillingService(data, id && id).then(
      (result: any) => {
        dispatch(
          Success(ADD_BRAND_INFO_SUCCESS, result.data, "post", updateStore)
        );
        callback();
      },
      (error: any) => {
        dispatch(Failure(ADD_BRAND_INFO_FAILURE, error.message, "post"));
        showToastErrorMessage(error.response.data.message);
      }
    );
  };
};

export const getBrandInfoAction = (id?: any) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_BRAND_INFO_REQUEST, "get"));
    await getBrandInfoService(id && id).then(
      (result: any) => {
        dispatch(Success(ADD_BRAND_INFO_SUCCESS, result.data, "get"));
      },
      (error: any) => {
        dispatch(Failure(ADD_BRAND_INFO_FAILURE, error.message, "get"));
      }
    );
  };
};
