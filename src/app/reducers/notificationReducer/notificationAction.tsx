import { showToastMessageFailure } from "@src/app/helpers/helperFunction";
import {
  GET_NOTIFICATIONS_SETTINGS_FAILURE,
  GET_NOTIFICATIONS_SETTINGS_REQUEST,
  GET_NOTIFICATIONS_SETTINGS_SUCCESS,
  UPDATE_NOTIFICATIONS_SETTINGS_FAILURE,
  UPDATE_NOTIFICATIONS_SETTINGS_REQUEST,
  UPDATE_NOTIFICATIONS_SETTINGS_SUCCESS,
} from "./actionTypes";
import {
  getNotificationService,
  updateNotificationService,
} from "./notificationService";

const fetchRequest = (type: string) => {
  return {
    type: type,
  };
};
const fetchSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const fetchFailure = (type: string, error: string) => {
  return {
    type: type,
    error: error,
  };
};

export const getNotificationAction = (id?: string) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_NOTIFICATIONS_SETTINGS_REQUEST));
    getNotificationService(id).then(
      (result: any) => {
        dispatch(fetchSuccess(GET_NOTIFICATIONS_SETTINGS_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_NOTIFICATIONS_SETTINGS_FAILURE, error));
      }
    );
  };
};

export const updateNotificationAction = (
  settings: any,
  callback: Function,
  onError: Function
) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(UPDATE_NOTIFICATIONS_SETTINGS_REQUEST));
    updateNotificationService(settings).then(
      (result: any) => {
        dispatch(fetchSuccess(UPDATE_NOTIFICATIONS_SETTINGS_SUCCESS, result));
        callback();
      },
      (error: any) => {
        onError(error?.response?.data);
        dispatch(fetchFailure(UPDATE_NOTIFICATIONS_SETTINGS_FAILURE, error));
      }
    );
  };
};
