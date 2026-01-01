import { searchparam } from "@src/app/helpers/helperFunction";
import {
  POST_UPDATE_FAILURE,
  POST_UPDATE_REQUEST,
  POST_UPDATE_SUCCESS,
} from "../actionTypes";
import { addUpdatesService, getUpdatesService } from "./updatesService";
import {
  GET_POST_LIST_FAILURE,
  GET_POST_LIST_REQUEST,
  GET_POST_LIST_SUCCESS,
} from "../../socialReducers/actionTypes";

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

// Basic
export const getUpdatesAction = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_POST_LIST_REQUEST));
    await getUpdatesService(searchObj).then(
      (result: any) => {
        dispatch(Success(GET_POST_LIST_SUCCESS, result.data.data));
      },
      (error: any) => {
        dispatch(Failure(GET_POST_LIST_FAILURE, error.message));
      }
    );
  };
};

export const addUpdatesAction = (data: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(POST_UPDATE_REQUEST));
    await addUpdatesService(data).then(
      (result: any) => {
        dispatch(Success(POST_UPDATE_SUCCESS, result.data.data));
        callback();
      },
      (error: any) => {
        dispatch(Failure(POST_UPDATE_FAILURE, error.message));
      }
    );
  };
};
