import {
  customizeShowToastMessageSuccess,
  getFormData,
  showToastMessageFailure,
  showToastMessageSuccess,
} from "../../../helpers/helperFunction";
import { searchparam } from "../../../helpers/helperFunction";
import { adminRelativePath } from "../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TEMPLATE_FIELD_LIST_NEW,
} from "../../../helpers/RoutesConstant";
import {
  ADD_TEMPLATE_FIELD_FAILURE,
  ADD_TEMPLATE_FIELD_REQUEST,
  ADD_TEMPLATE_FIELD_SUCCESS,
  GET_TEMPLATE_FIELD_FAILURE,
  GET_TEMPLATE_FIELD_REQUEST,
  GET_TEMPLATE_FIELD_SUCCESS,
  GET_TEMPLATE_FIELD_TYPE_FAILURE,
  GET_TEMPLATE_FIELD_TYPE_REQUEST,
  GET_TEMPLATE_FIELD_TYPE_SUCCESS,
  UPDATE_TEMPLATE_FIELD_FAILURE,
  UPDATE_TEMPLATE_FIELD_REQUEST,
  UPDATE_TEMPLATE_FIELD_STATUS_FAILURE,
  UPDATE_TEMPLATE_FIELD_STATUS_REQUEST,
  UPDATE_TEMPLATE_FIELD_STATUS_SUCCESS,
  UPDATE_TEMPLATE_FIELD_SUCCESS,
  VIEW_TEMPLATE_FIELD_FAILURE,
  VIEW_TEMPLATE_FIELD_REQUEST,
  VIEW_TEMPLATE_FIELD_SUCCESS,
} from "../actionTypes";
import {
  addTemplateFieldService,
  getTemplateFieldService,
  getTemplateFieldTypeService,
  updateTemplateFieldService,
  updateTemplateFieldStatusService,
  viewTemplateFieldService,
} from "./templateFieldService";

const templateFieldRequest = (type: string) => {
  return {
    type: type,
  };
};
const templateFieldSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const templateFieldFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const addTemplateField = (formData: object, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(templateFieldRequest(ADD_TEMPLATE_FIELD_REQUEST));

    await addTemplateFieldService(formData).then(
      (result: any) => {
        dispatch(templateFieldSuccess(ADD_TEMPLATE_FIELD_SUCCESS, result));
        customizeShowToastMessageSuccess("Template Field Added Succefully");
        callback(adminRelativePath(`${SOCIAL_TEMPLATE_FIELD_LIST_NEW}`));
      },
      (error: any) => {
        dispatch(
          templateFieldFailure(ADD_TEMPLATE_FIELD_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};

export const getTemplateFieldType = () => {
  return async (dispatch: any) => {
    dispatch(templateFieldRequest(GET_TEMPLATE_FIELD_TYPE_REQUEST));

    await getTemplateFieldTypeService().then(
      (result: any) =>
        dispatch(
          templateFieldSuccess(GET_TEMPLATE_FIELD_TYPE_SUCCESS, result.data)
        ),
      (error: any) =>
        dispatch(
          templateFieldFailure(GET_TEMPLATE_FIELD_TYPE_FAILURE, error.message)
        )
    );
  };
};

export const viewTemplateField = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(templateFieldRequest(VIEW_TEMPLATE_FIELD_REQUEST));

    await viewTemplateFieldService(searchObj).then(
      (result: any) =>
        dispatch(
          templateFieldSuccess(VIEW_TEMPLATE_FIELD_SUCCESS, result.data)
        ),
      (error: any) =>
        dispatch(
          templateFieldFailure(VIEW_TEMPLATE_FIELD_FAILURE, error.message)
        )
    );
  };
};

export const getTemplateField = (id: number) => {
  return async (dispatch: any) => {
    dispatch(templateFieldRequest(GET_TEMPLATE_FIELD_REQUEST));

    await getTemplateFieldService(id).then(
      (result: any) => {
        dispatch(templateFieldSuccess(GET_TEMPLATE_FIELD_SUCCESS, result.data));
        dispatch(templateFieldFailure(UPDATE_TEMPLATE_FIELD_FAILURE, ""));
      },
      (error: any) =>
        dispatch(
          templateFieldFailure(GET_TEMPLATE_FIELD_FAILURE, error.message)
        )
    );
  };
};

export const updateTemplateField = (
  formData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(templateFieldRequest(UPDATE_TEMPLATE_FIELD_REQUEST));
    await updateTemplateFieldService(getFormData(formData), id).then(
      (result: any) => {
        dispatch(templateFieldSuccess(UPDATE_TEMPLATE_FIELD_SUCCESS, result));
        customizeShowToastMessageSuccess("Template Field Updated Succefully");
        callback(adminRelativePath(`${SOCIAL_TEMPLATE_FIELD_LIST_NEW}`));
      },
      (error: any) => {
        dispatch(
          templateFieldFailure(UPDATE_TEMPLATE_FIELD_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};

export const updateTemplateFieldStatus = (fromData: object, id: number) => {
  return async (dispatch: any) => {
    dispatch(templateFieldRequest(UPDATE_TEMPLATE_FIELD_STATUS_REQUEST));

    await updateTemplateFieldStatusService(fromData, id).then(
      (result: any) => {
        dispatch(
          templateFieldSuccess(UPDATE_TEMPLATE_FIELD_STATUS_SUCCESS, result)
        );
        showToastMessageSuccess();
      },
      (error: any) => {
        dispatch(
          templateFieldFailure(
            UPDATE_TEMPLATE_FIELD_STATUS_FAILURE,
            error.message
          )
        );
        showToastMessageFailure();
      }
    );
  };
};
