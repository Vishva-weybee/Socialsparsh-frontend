import { showToastMessageFailure } from "@src/app/helpers/helperFunction";
import {
  ADD_SOCIAL_POST_FAILURE,
  ADD_SOCIAL_POST_REQUEST,
  ADD_SOCIAL_POST_SUCCESS,
  GET_CONNECT_ACCOUNT_FAILURE,
  GET_CONNECT_ACCOUNT_REQUEST,
  GET_CONNECT_ACCOUNT_SUCCESS,
} from "../actionTypes";
import {
  addPostTosocialAccountService,
  addScheduleTosocialAccountService,
  getConnetAccountService,
} from "./connectAccountService";
import { showToastSuccessMessage } from "@src/app/components/pages/card/helper";
import ReactGA from "react-ga4";
import moment from "moment";

const connectAccountRequest = (type: string) => {
  return {
    type: type,
  };
};
const connectAccountSuccess = (type: string, data: any) => {
  return {
    type: type,
    payload: data,
  };
};
const connectAccountFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const getConnectAccount = (id?: string) => {
  return async (dispatch: any) => {
    dispatch(connectAccountRequest(GET_CONNECT_ACCOUNT_REQUEST));
    await getConnetAccountService(id && id).then(
      (result: any) =>
        dispatch(
          connectAccountSuccess(GET_CONNECT_ACCOUNT_SUCCESS, result.data)
        ),
      (error: any) =>
        dispatch(
          connectAccountFailure(GET_CONNECT_ACCOUNT_FAILURE, error.message)
        )
    );
  };
};

export const addPostToSocialChannels = (formData: object, callback?: any) => {
  return async (dispatch: any) => {
    dispatch(connectAccountRequest(ADD_SOCIAL_POST_REQUEST));

    await addPostTosocialAccountService(formData).then(
      (result: any) => {
        dispatch(connectAccountSuccess(ADD_SOCIAL_POST_SUCCESS, result));
        ReactGA.event("created", {
          category: "POST",
          label: moment(),
        });
        showToastSuccessMessage("Posted Successfully");
        callback && callback();
      },
      (error: any) => {
        showToastMessageFailure(error?.response?.data?.error?.errorMessage);
        if (error.response.status === 422) {
          callback && callback();
        }
        dispatch(
          connectAccountFailure(
            ADD_SOCIAL_POST_FAILURE,
            error?.response?.data?.error?.errorMessage
          )
        );
      }
    );
  };
};

export const addScheduleToSocialChannels = (
  formData: object,
  callback?: any
) => {
  return async (dispatch: any) => {
    // dispatch(connectAccountRequest(ADD_SOCIAL_SCHEDULE_REQUEST));
    dispatch(connectAccountRequest(ADD_SOCIAL_POST_REQUEST));

    await addScheduleTosocialAccountService(formData)
      .then((result: any) => {
        // dispatch(connectAccountSuccess(ADD_SOCIAL_SCHEDULE_SUCCESS, result));
        dispatch(connectAccountSuccess(ADD_SOCIAL_POST_SUCCESS, result));
        callback && callback();
      })
      .catch((error: any) => {
        showToastMessageFailure(error.response.data.error.errorMessage);
        // dispatch(connectAccountFailure(ADD_SOCIAL_SCHEDULE_FAILURE, error.message));
        dispatch(connectAccountFailure(ADD_SOCIAL_POST_FAILURE, error.message));
        // callback && callback();
      });
  };
};
