import { searchparam } from "@src/app/helpers/helperFunction";
import {
  GET_FORM_RESPONSE_FAILURE,
  GET_FORM_RESPONSE_REQUEST,
  GET_FORM_RESPONSE_SUCCESS,
  GET_SUBSCRIBERS_FAILURE,
  GET_SUBSCRIBERS_REQUEST,
  GET_SUBSCRIBERS_SUCCESS,
} from "../actionTypes";
import {
  getFormResponseService,
  getSubscribersService,
} from "./analyticsService";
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
const Failure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const getSubscribersAction = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_SUBSCRIBERS_REQUEST));
    await getSubscribersService(searchObj).then(
      (result: any) => {
        dispatch(Success(GET_SUBSCRIBERS_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(GET_SUBSCRIBERS_FAILURE, error.message));
      }
    );
  };
};

export const getFormResponseAction = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_FORM_RESPONSE_REQUEST));
    await getFormResponseService(searchObj).then(
      (result: any) => {
        dispatch(Success(GET_FORM_RESPONSE_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(GET_FORM_RESPONSE_FAILURE, error.message));
      }
    );
  };
};
