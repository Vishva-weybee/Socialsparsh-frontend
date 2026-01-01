import { viewTemplateService } from "./viewService";
import { VIEW_TEMPLATE_FAILURE, VIEW_TEMPLATE_SUCCESS, VIEW_TEMPLATE_REQUEST } from "../actionTypes";

const viewRequest = (type: string) => {
  return {
    type: type,
  };
};
const viewSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const viewFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const viewTemplate = (viewId: any) => {
  return async (dispatch: any) => {
    dispatch(viewRequest(VIEW_TEMPLATE_REQUEST));
    await viewTemplateService(viewId).then(
      (result: any) => dispatch(viewSuccess(VIEW_TEMPLATE_SUCCESS, { data: result.data, id: viewId })),
      (error: any) => dispatch(viewFailure(VIEW_TEMPLATE_FAILURE, error.message))
    );
  };
};
