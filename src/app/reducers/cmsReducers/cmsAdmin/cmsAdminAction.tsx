import { showToastMessageFailure, showToastMessageSuccess } from "../../../helpers/helperFunction";
import {
  ADD_TEMPLATE_FAILURE,
  ADD_TEMPLATE_REQUEST,
  ADD_TEMPLATE_SUCCESS,
  DELETE_TEMPLATE_FAILURE,
  DELETE_TEMPLATE_REQUEST,
  DELETE_TEMPLATE_SUCCESS,
  GET_TEMPLATE_BY_ID_FAILURE,
  GET_TEMPLATE_BY_ID_REQUEST,
  GET_TEMPLATE_BY_ID_SUCCESS,
  UPDATE_TEMPLATE_BY_ID_FAILURE,
  UPDATE_TEMPLATE_BY_ID_REQUEST,
  UPDATE_TEMPLATE_BY_ID_SUCCESS,
} from "../actionTypes";
import { addTemplateService, deleteTemplateService, getTemplateByIdService, updateTemplateByIdService } from "./cmsAdminService";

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

export const addTemplateAction = (details: any, callBack: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(ADD_TEMPLATE_REQUEST));

    await addTemplateService(details).then(
      (result: any) => {
        dispatch(Success(ADD_TEMPLATE_SUCCESS, result.data));
        showToastMessageSuccess(result.data.message);
        callBack();
      },
      (err: any) => {
        dispatch(Failure(ADD_TEMPLATE_FAILURE, err.message));
        showToastMessageFailure(err.response.data.message);
      }
    );
  };
};

export const deleteTemplateAction = (id: any, callBack: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(DELETE_TEMPLATE_REQUEST));

    await deleteTemplateService(id).then(
      (result: any) => {
        dispatch(Success(DELETE_TEMPLATE_SUCCESS, result.data));
        callBack();
      },
      (err: any) => {
        dispatch(Failure(DELETE_TEMPLATE_FAILURE, err.message));
        showToastMessageFailure(err.response.data.message);
      }
    );
  };
};

export const getTemplateByIdAction = (id: any) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_TEMPLATE_BY_ID_REQUEST));
    await getTemplateByIdService(id).then(
      (result: any) => {
        dispatch(Success(GET_TEMPLATE_BY_ID_SUCCESS, result.data));
      },
      (err: any) => {
        dispatch(Failure(GET_TEMPLATE_BY_ID_FAILURE, err.message));
        showToastMessageFailure(err.response.data.message);
      }
    );
  };
};

export const updateTemplateByIdAction = (id: any, details: any, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(Request(UPDATE_TEMPLATE_BY_ID_REQUEST));
    await updateTemplateByIdService(id, details).then(
      (result: any) => {
        dispatch(Success(UPDATE_TEMPLATE_BY_ID_SUCCESS, result.data));
        callback();
      },
      (err: any) => {
        dispatch(Failure(UPDATE_TEMPLATE_BY_ID_FAILURE, err.message));
        showToastMessageFailure(err.response.data.message);
      }
    );
  };
};
