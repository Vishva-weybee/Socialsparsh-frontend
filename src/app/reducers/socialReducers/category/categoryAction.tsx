import {
  customizeShowToastMessageError,
  customizeShowToastMessageSuccess,
  searchparam,
  showToastMessageFailure,
  showToastMessageSuccess,
} from "../../../helpers/helperFunction";
import { adminRelativePath } from "../../../helpers/relativePath";
import {
  SOCIAL_CATEGORY_LIST,
  SOCIAL_HOME_NEW,
  SOCIAL_SUB_CATEGORY_LIST,
} from "../../../helpers/RoutesConstant";
import {
  ADD_CATEGORY_REQUEST,
  ADD_CATEGORY_SUCCESS,
  ADD_CATEGORY_FAILURE,
  VIEW_CATEGORY_REQUEST,
  VIEW_CATEGORY_SUCCESS,
  VIEW_CATEGORY_FAILURE,
  GET_CATEGORY_REQUEST,
  GET_CATEGORY_SUCCESS,
  GET_CATEGORY_FAILURE,
  UPDATE_CATEGORY_SUCCESS,
  UPDATE_CATEGORY_REQUEST,
  UPDATE_CATEGORY_FAILURE,
  UPDATE_CATEGORY_STATUS_REQUEST,
  UPDATE_CATEGORY_STATUS_SUCCESS,
  UPDATE_CATEGORY_STATUS_FAILURE,
  VIEW_SUB_CATEGORY_REQUEST,
  VIEW_SUB_CATEGORY_SUCCESS,
  VIEW_SUB_CATEGORY_FAILURE,
  ADD_SUB_CATEGORY_REQUEST,
  ADD_SUB_CATEGORY_SUCCESS,
  ADD_SUB_CATEGORY_FAILURE,
  UPDATE_SUB_CATEGORY_STATUS_REQUEST,
  UPDATE_SUB_CATEGORY_STATUS_SUCCESS,
  UPDATE_SUB_CATEGORY_STATUS_FAILURE,
  GET_SUB_CATEGORY_REQUEST,
  GET_SUB_CATEGORY_SUCCESS,
  GET_SUB_CATEGORY_FAILURE,
  UPDATE_SUB_CATEGORY_SUCCESS,
  UPDATE_SUB_CATEGORY_REQUEST,
  UPDATE_SUB_CATEGORY_FAILURE,
} from "../actionTypes";
import {
  addCategoryService,
  addSubCategoryService,
  getCategoryService,
  getSubCategoryService,
  updateCategoryService,
  updateCategoryStatusService,
  updateSubCategoryService,
  updateSubCategoryStatusService,
  viewCategoryService,
  viewSubCategoryService,
} from "./categoryService";

const categoryRequest = (type: string) => {
  return {
    type: type,
  };
};
const categorySuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const categoryFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

const subCategoryRequest = (type: string) => {
  return {
    type: type,
  };
};
const subCategorySuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const subCategoryFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const addCategory = (formData: object, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(categoryRequest(ADD_CATEGORY_REQUEST));

    await addCategoryService(formData).then(
      (result: any) => {
        dispatch(categorySuccess(ADD_CATEGORY_SUCCESS, result));
        customizeShowToastMessageSuccess("Category Added Succefully");
        callback(adminRelativePath(`${SOCIAL_CATEGORY_LIST}`));
      },
      (error: any) => {
        dispatch(categoryFailure(ADD_CATEGORY_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const addSubCategory = (formData: object, callback: Function) => {
  return async (dispatch: any) => {
    dispatch(subCategoryRequest(ADD_SUB_CATEGORY_REQUEST));

    await addSubCategoryService(formData).then(
      (result: any) => {
        dispatch(subCategorySuccess(ADD_SUB_CATEGORY_SUCCESS, result));
        customizeShowToastMessageSuccess("Sub Category Added Succefully");
        callback(adminRelativePath(`${SOCIAL_SUB_CATEGORY_LIST}`));
      },
      (error: any) => {
        dispatch(subCategoryFailure(ADD_SUB_CATEGORY_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const viewCategory = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(categoryRequest(VIEW_CATEGORY_REQUEST));

    await viewCategoryService(searchObj).then(
      (result: any) =>
        dispatch(categorySuccess(VIEW_CATEGORY_SUCCESS, result.data)),
      (error: any) =>
        dispatch(categoryFailure(VIEW_CATEGORY_FAILURE, error.message))
    );
  };
};

export const viewSubCategory = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(subCategoryRequest(VIEW_SUB_CATEGORY_REQUEST));

    await viewSubCategoryService(searchObj).then(
      (result: any) =>
        dispatch(subCategorySuccess(VIEW_SUB_CATEGORY_SUCCESS, result.data)),
      (error: any) =>
        dispatch(subCategoryFailure(VIEW_SUB_CATEGORY_FAILURE, error.message))
    );
  };
};

export const getCategory = (id: number) => {
  return async (dispatch: any) => {
    dispatch(categoryRequest(GET_CATEGORY_REQUEST));

    await getCategoryService(id).then(
      (result: any) => {
        dispatch(categorySuccess(GET_CATEGORY_SUCCESS, result.data));
        dispatch(categoryFailure(UPDATE_CATEGORY_FAILURE, ""));
      },
      (error: any) =>
        dispatch(categoryFailure(GET_CATEGORY_FAILURE, error.message))
    );
  };
};

export const getSubCategory = (id: number) => {
  return async (dispatch: any) => {
    dispatch(subCategoryRequest(GET_SUB_CATEGORY_REQUEST));

    await getSubCategoryService(id).then(
      (result: any) => {
        dispatch(subCategorySuccess(GET_SUB_CATEGORY_SUCCESS, result.data));
        dispatch(subCategoryFailure(UPDATE_SUB_CATEGORY_FAILURE, ""));
      },
      (error: any) =>
        dispatch(subCategoryFailure(GET_SUB_CATEGORY_FAILURE, error.message))
    );
  };
};

export const updateCategory = (
  fromData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(categoryRequest(UPDATE_CATEGORY_REQUEST));

    await updateCategoryService(fromData, id).then(
      (result: any) => {
        dispatch(categorySuccess(UPDATE_CATEGORY_SUCCESS, result));
        customizeShowToastMessageSuccess("Category Updated Succefully");
        callback(adminRelativePath(`${SOCIAL_CATEGORY_LIST}`));
      },
      (error: any) => {
        dispatch(categoryFailure(UPDATE_CATEGORY_FAILURE, error.message));
        showToastMessageFailure();
      }
    );
  };
};

export const updateSubCategory = (
  fromData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(subCategoryRequest(UPDATE_SUB_CATEGORY_REQUEST));

    await updateSubCategoryService(fromData, id).then(
      (result: any) => {
        dispatch(subCategorySuccess(UPDATE_SUB_CATEGORY_SUCCESS, result));
        customizeShowToastMessageSuccess("Sub Category Updated Succefully");
        callback(adminRelativePath(`${SOCIAL_SUB_CATEGORY_LIST}`));
      },
      (error: any) => {
        dispatch(
          subCategoryFailure(UPDATE_SUB_CATEGORY_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};

export const updateCategoryStatus = (
  fromData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(categoryRequest(UPDATE_CATEGORY_STATUS_REQUEST));

    await updateCategoryStatusService(fromData, id).then(
      (result: any) => {
        dispatch(categorySuccess(UPDATE_CATEGORY_STATUS_SUCCESS, result));
        customizeShowToastMessageSuccess(
          "Category Status Updated Successfully"
        );
        callback();
      },
      (error: any) => {
        dispatch(
          categoryFailure(UPDATE_CATEGORY_STATUS_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};

export const updateSubCategoryStatus = (
  fromData: object,
  id: number,
  callback: Function
) => {
  return async (dispatch: any) => {
    dispatch(subCategoryRequest(UPDATE_SUB_CATEGORY_STATUS_REQUEST));

    await updateSubCategoryStatusService(fromData, id).then(
      (result: any) => {
        dispatch(
          subCategorySuccess(UPDATE_SUB_CATEGORY_STATUS_SUCCESS, result)
        );
        customizeShowToastMessageSuccess(
          "Sub Category Status Updated Successfully"
        );
        callback();
      },
      (error: any) => {
        dispatch(
          subCategoryFailure(UPDATE_SUB_CATEGORY_STATUS_FAILURE, error.message)
        );
        showToastMessageFailure();
      }
    );
  };
};
