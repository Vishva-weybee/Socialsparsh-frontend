import {
  GET_CAPTION_BY_SUBCATEGORY_FAILURE,
  GET_CAPTION_BY_SUBCATEGORY_REQUEST,
  GET_CAPTION_BY_SUBCATEGORY_SUCCESS,
  GET_CAPTION_BY_TEMPLATE_FAILURE,
  GET_CAPTION_BY_TEMPLATE_REQUEST,
  GET_CAPTION_BY_TEMPLATE_SUCCESS,
} from "../actionTypes";
import {
  getCaptionBySubcategoryService,
  getCaptionByTemplateService,
} from "./getCaptionBySubCategoryService";

const captionRequest = (type: string) => {
  return {
    type: type,
  };
};
const captionSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const captionFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const getCaptionBySubCategory = (id: number) => {
  return async (dispatch: any) => {
    dispatch(captionRequest(GET_CAPTION_BY_SUBCATEGORY_REQUEST));

    await getCaptionBySubcategoryService(id).then(
      (result: any) => {
        dispatch(
          captionSuccess(GET_CAPTION_BY_SUBCATEGORY_SUCCESS, result.data)
        );
      },
      (error: any) =>
        dispatch(
          captionFailure(GET_CAPTION_BY_SUBCATEGORY_FAILURE, error.message)
        )
    );
  };
};
export const getCaptionByTemplate = (id: number) => {
  return async (dispatch: any) => {
    dispatch(captionRequest(GET_CAPTION_BY_TEMPLATE_REQUEST));

    await getCaptionByTemplateService(id).then(
      (result: any) => {
        dispatch(captionSuccess(GET_CAPTION_BY_TEMPLATE_SUCCESS, result.data));
      },
      (error: any) =>
        dispatch(captionFailure(GET_CAPTION_BY_TEMPLATE_FAILURE, error.message))
    );
  };
};
