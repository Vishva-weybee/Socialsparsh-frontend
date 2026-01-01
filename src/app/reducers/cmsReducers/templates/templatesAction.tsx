import { TemplateService } from "./templatesService";
import { TEMPLATE_FAILURE, TEMPLATE_SUCCESS, TEMPLATE_REQUEST } from "../actionTypes";

const templateRequest = (type: string) => {
  return {
    type: type,
  };
};
const templateSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const templateFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const addTemplate = () => {
  return async (dispatch: any) => {
    dispatch(templateRequest(TEMPLATE_REQUEST));

    await TemplateService().then(
      (result: any) => dispatch(templateSuccess(TEMPLATE_SUCCESS, result.data)),
      (error: any) => {
        dispatch(templateFailure(TEMPLATE_FAILURE, error.message));
      }
    );
  };
};
