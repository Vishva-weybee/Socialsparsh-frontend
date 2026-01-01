import {
  customizeShowToastMessageSuccess,
  searchparam,
  showToastMessageFailure,
  showToastMessageSuccess,
} from "../../../helpers/helperFunction";
import { adminRelativePath } from "../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TAG_LIST_NEW,
} from "../../../helpers/RoutesConstant";
import {
  ADD_TAG_FAILURE,
  ADD_TAG_REQUEST,
  ADD_TAG_SUCCESS,
  GET_TAG_FAILURE,
  GET_TAG_REQUEST,
  GET_TAG_SUCCESS,
  UPDATE_TAG_FAILURE,
  UPDATE_TAG_REQUEST,
  UPDATE_TAG_STATUS_FAILURE,
  UPDATE_TAG_STATUS_REQUEST,
  UPDATE_TAG_STATUS_SUCCESS,
  UPDATE_TAG_SUCCESS,
  VIEW_TAG_FAILURE,
  VIEW_TAG_REQUEST,
  VIEW_TAG_SUCCESS,
} from "../actionTypes";
import {
  addTagService,
  getTagService,
  updateTagService,
  updateTagStatusService,
  viewTagService,
} from "./tagService";

const tagRequest = (type: string) => {
  return {
    type: type,
  };
};
const tagSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const tagFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const addTag = (formData: object, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(tagRequest(ADD_TAG_REQUEST));

    await addTagService(formData).then(
      (result: any) => {
        dispatch(tagSuccess(ADD_TAG_SUCCESS, result));
        customizeShowToastMessageSuccess("Tag Added Successfully");
        callback(adminRelativePath(`${SOCIAL_TAG_LIST_NEW}`));
      },
      (error: any) => {
        dispatch(tagFailure(ADD_TAG_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const viewTag = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(tagRequest(VIEW_TAG_REQUEST));

    await viewTagService(searchObj).then(
      (result: any) => dispatch(tagSuccess(VIEW_TAG_SUCCESS, result.data)),
      (error: any) => dispatch(tagFailure(VIEW_TAG_FAILURE, error.message))
    );
  };
};

export const getTag = (id: number) => {
  return async (dispatch: any) => {
    dispatch(tagRequest(GET_TAG_REQUEST));

    await getTagService(id).then(
      (result: any) => {
        dispatch(tagSuccess(GET_TAG_SUCCESS, result.data));
        dispatch(tagFailure(UPDATE_TAG_FAILURE, ""));
      },
      (error: any) => dispatch(tagFailure(GET_TAG_FAILURE, error.message))
    );
  };
};

export const updateTag = (fromData: object, id: number, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(tagRequest(UPDATE_TAG_REQUEST));

    await updateTagService(fromData, id).then(
      (result: any) => {
        dispatch(tagSuccess(UPDATE_TAG_SUCCESS, result));
        customizeShowToastMessageSuccess("Tag Updated Successfully");
        callback(adminRelativePath(`${SOCIAL_TAG_LIST_NEW}`));
      },
      (error: any) => {
        dispatch(tagFailure(UPDATE_TAG_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const updateTagStatus = (
  fromData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(tagRequest(UPDATE_TAG_STATUS_REQUEST));

    await updateTagStatusService(fromData, id).then(
      (result: any) => {
        dispatch(tagSuccess(UPDATE_TAG_STATUS_SUCCESS, result));
        customizeShowToastMessageSuccess("Tag Status Updated Successfully");
        callback();
      },
      (error: any) => {
        dispatch(tagFailure(UPDATE_TAG_STATUS_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};
