import { searchparam } from "@src/app/helpers/helperFunction";
import {
  GET_ALL_USER_LIST_FAILURE,
  GET_ALL_USER_LIST_REUEST,
  GET_ALL_USER_LIST_SUCCESS,
  GET_FRAMES_BY_USER_ID_FAILURE,
  GET_FRAMES_BY_USER_ID_REQUEST,
  GET_FRAMES_BY_USER_ID_SUCCESS,
  GET_FRAME_WITH_PAGINATION_FAILURE,
  GET_FRAME_WITH_PAGINATION_REQUEST,
  GET_FRAME_WITH_PAGINATION_SUCCESS,
  GET_USERS_DATA_FOR_FRAME_FAILURE,
  GET_USERS_DATA_FOR_FRAME_REUEST,
  GET_USERS_DATA_FOR_FRAME_SUCCESS,
  SET_DEFAULT_FRAME_FAILURE,
  SET_DEFAULT_FRAME_REUEST,
  SET_DEFAULT_FRAME_SUCCESS,
  SET_FRAME_TO_USER_FAILURE,
  SET_FRAME_TO_USER_REUEST,
  SET_FRAME_TO_USER_SUCCESS,
} from "../actionTypes";
import {
  getAllUserListService,
  getFrameWithPagination,
  getFramesbyUserIdService,
  getUserDataForFramePreviewService,
  setDefaultFrameService,
  setFramesToUserService,
} from "./framesByUSerIdService";

const framesByUserIdRequest = (type: string) => {
  return {
    type: type,
  };
};
export const framesByUserIdSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const framesByUserIdFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const getFramesbyUserId = (callback?: Function) => {
  return async (dispatch: any) => {
    dispatch(framesByUserIdRequest(GET_FRAMES_BY_USER_ID_REQUEST));

    await getFramesbyUserIdService().then(
      (result: any) => {
        dispatch(
          framesByUserIdSuccess(GET_FRAMES_BY_USER_ID_SUCCESS, result.data)
        );
        result.data.data.length > 0 &&
          callback &&
          callback(result.data.data[0]);
      },
      (error: any) =>
        dispatch(
          framesByUserIdFailure(GET_FRAMES_BY_USER_ID_FAILURE, error.message)
        )
    );
  };
};

// Get User's data to preview 10-15 actual frame on add frame panel
export const getUsersDataForFrame = (frameId: number = 0) => {
  return async (dispatch: any) => {
    dispatch(framesByUserIdRequest(GET_USERS_DATA_FOR_FRAME_REUEST));

    await getUserDataForFramePreviewService(frameId).then(
      (result: any) => {
        dispatch(
          framesByUserIdSuccess(GET_USERS_DATA_FOR_FRAME_SUCCESS, result.data)
        );
      },
      (error: any) => {
        dispatch(
          framesByUserIdFailure(GET_USERS_DATA_FOR_FRAME_FAILURE, error.message)
        );
      }
    );
  };
};

// Set default frame userwise
export const setDefaultFrameAction = (frameId: number, callback?: Function) => {
  return async (dispatch: any) => {
    dispatch(framesByUserIdRequest(SET_DEFAULT_FRAME_REUEST));

    await setDefaultFrameService(frameId).then(
      (result: any) => {
        dispatch(framesByUserIdSuccess(SET_DEFAULT_FRAME_SUCCESS, result.data));
        callback && callback();
      },
      (error: any) => {
        dispatch(
          framesByUserIdFailure(SET_DEFAULT_FRAME_FAILURE, error.message)
        );
      }
    );
  };
};

export const getAllUserList = () => {
  return async (dispatch: any) => {
    dispatch(framesByUserIdRequest(GET_ALL_USER_LIST_REUEST));

    await getAllUserListService().then(
      (result: any) => {
        dispatch(framesByUserIdSuccess(GET_ALL_USER_LIST_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(
          framesByUserIdFailure(GET_ALL_USER_LIST_FAILURE, error.message)
        );
      }
    );
  };
};

export const setFrameToUser = (data: any) => {
  return async (dispatch: any) => {
    dispatch(framesByUserIdRequest(SET_FRAME_TO_USER_REUEST));

    await setFramesToUserService(data).then(
      (result: any) => {
        dispatch(framesByUserIdSuccess(SET_FRAME_TO_USER_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(
          framesByUserIdFailure(SET_FRAME_TO_USER_FAILURE, error.message)
        );
      }
    );
  };
};

export const getFramesWithPagination = (
  searchObj: searchparam,
  callback?: Function
) => {
  return async (dispatch: any) => {
    dispatch(framesByUserIdRequest(GET_FRAME_WITH_PAGINATION_REQUEST));

    await getFrameWithPagination(searchObj).then(
      (result: any) => {
        dispatch(
          framesByUserIdSuccess(GET_FRAME_WITH_PAGINATION_SUCCESS, result.data)
        );
        result.data.data?.length > 0 &&
          callback &&
          callback(result.data.data[0]);
      },
      (error: any) =>
        dispatch(
          framesByUserIdFailure(
            GET_FRAME_WITH_PAGINATION_FAILURE,
            error.message
          )
        )
    );
  };
};
