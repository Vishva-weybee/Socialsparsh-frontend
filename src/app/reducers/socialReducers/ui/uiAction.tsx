import {
  UI_CATEGORY_FAILURE,
  UI_CATEGORY_REQUEST,
  UI_CATEGORY_SUCCESS,
  UI_IMAGE_FAILURE,
  UI_IMAGE_REQUEST,
  UI_IMAGE_SUCCESS,
  UI_RELATED_CATEGORY_REQUEST,
  UI_RELATED_CATEGORY_SUCCESS,
  UI_RELATED_CATEGORY_FAILURE,
  UI_TEMPLATE_DETAILS_REQUEST,
  UI_TEMPLATE_DETAILS_SUCCESS,
  UI_TEMPLATE_DETAILS_ERROR,
  SUBCATEGORY_LIST_REQUEST,
  SUBCATEGORY_LIST_SUCCESS,
  SUBCATEGORY_LIST_FAILURE,
  UI_RELATED_SUB_CATEGORY_REQUEST,
  UI_RELATED_SUB_CATEGORY_SUCCESS,
  UI_RELATED_SUB_CATEGORY_FAILURE,
} from "../actionTypes";
import {
  GetActiveCategories,
  GetUiImages,
  GetRelatedCategories,
  getSubCategoryList,
  GetRelatedSubCategories,
} from "./uiService";

const request = (type: string) => {
  return { type: type };
};
const success = (type: string, data: object) => {
  return { type: type, payload: data };
};
const failure = (type: string, err: any) => {
  return { type: type, payload: err };
};

export const fetchActiveCategory = () => {
  return (dispatch: any) => {
    dispatch(request(UI_CATEGORY_REQUEST));
    return GetActiveCategories().then(
      (result: any) => {
        dispatch(success(UI_CATEGORY_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(failure(UI_CATEGORY_FAILURE, error.message));
      }
    );
  };
};

export const fetchUiImages = () => {
  return (dispatch: any) => {
    dispatch(request(UI_IMAGE_REQUEST));
    return GetUiImages().then(
      (result: any) => {
        dispatch(success(UI_IMAGE_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(failure(UI_IMAGE_FAILURE, error.message));
      }
    );
  };
};

export const fetchRelatedCategory = (category: any) => {
  return (dispatch: any) => {
    dispatch(request(UI_RELATED_CATEGORY_REQUEST));
    return GetRelatedCategories(category).then(
      (result: any) => {
        dispatch(success(UI_RELATED_CATEGORY_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(failure(UI_RELATED_CATEGORY_FAILURE, error.message));
      }
    );
  };
};
export const fetchRelatedSubCategory = (subCategory: any) => {
  return (dispatch: any) => {
    dispatch(request(UI_RELATED_SUB_CATEGORY_REQUEST));
    return GetRelatedSubCategories(subCategory).then(
      (result: any) => {
        dispatch(success(UI_RELATED_SUB_CATEGORY_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(failure(UI_RELATED_SUB_CATEGORY_FAILURE, error.message));
      }
    );
  };
};

export const fetchSubCategoryList = (id: any) => {
  return async (dispatch: any) => {
    dispatch(request(SUBCATEGORY_LIST_REQUEST));
    await getSubCategoryList(id).then(
      (result: any) => {
        dispatch(success(SUBCATEGORY_LIST_SUCCESS, result.data));
      },
      (error: any) => {
        dispatch(failure(SUBCATEGORY_LIST_FAILURE, error.message));
      }
    );
  };
};
