import { templateFieldsService, downloadTemplateService, previewTemplateService, saveTemplateService } from "./formService";
import {
  TEMPLATE_FIELDS_FAILURE,
  TEMPLATE_FIELDS_SUCCESS,
  TEMPLATE_FIELDS_REQUEST,
  DOWNLAOD_TEMPLATE_REQUEST,
  DOWNLAOD_TEMPLATE_SUCCESS,
  DOWNLAOD_TEMPLATE_FAILURE,
  PREVIEW_TEMPLATE_FAILURE,
  PREVIEW_TEMPLATE_SUCCESS,
  PREVIEW_TEMPLATE_REQUEST,
  SAVE_TEMPLATE_REQUEST,
  SAVE_TEMPLATE_SUCCESS,
  SAVE_TEMPLATE_FAILURE,
} from "../actionTypes";
import { showToastMessageFailure } from "../../../helpers/helperFunction";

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

export const templateFields = (templateId: any) => {
  return async (dispatch: any) => {
    dispatch(Request(TEMPLATE_FIELDS_REQUEST));
    await templateFieldsService(templateId).then(
      (result: any) => dispatch(Success(TEMPLATE_FIELDS_SUCCESS, result.data.data)),
      (error: any) => {
        // showToastMessageFailure();
        dispatch(Failure(TEMPLATE_FIELDS_FAILURE, error.message));
      }
    );
  };
};

export const downloadTemplate = (previewId: any) => {
  return async (dispatch: any) => {
    dispatch(Request(DOWNLAOD_TEMPLATE_REQUEST));
    await downloadTemplateService(previewId).then(
      (result: any) => dispatch(Success(DOWNLAOD_TEMPLATE_SUCCESS, result)),
      (error: any) => dispatch(Failure(DOWNLAOD_TEMPLATE_FAILURE, error))
    );
  };
};

export const previewTemplate = (previewId: any) => {
  return async (dispatch: any) => {
    dispatch(Request(PREVIEW_TEMPLATE_REQUEST));
    await previewTemplateService(previewId).then(
      (result: any) => {
        dispatch(Success(PREVIEW_TEMPLATE_SUCCESS, result.data.data));
        window.open(new URL(result.data.data), "_blank", "noopener,noreferrer");
      },
      (error: any) => {
        dispatch(Failure(PREVIEW_TEMPLATE_FAILURE, error.message));
      }
    );
  };
};

export const saveTemplate = (userData: any, templateId: any, callback?: any) => {
  return async (dispatch: any) => {
    dispatch(Request(SAVE_TEMPLATE_REQUEST));
    await saveTemplateService(userData, templateId).then(
      (result: any) => {
        dispatch(Success(SAVE_TEMPLATE_SUCCESS, result));
        callback && callback(true);
      },
      (error: any) => {
        showToastMessageFailure();
        dispatch(Failure(SAVE_TEMPLATE_FAILURE, error.message));
        callback && callback(false);
      }
    );
  };
};
