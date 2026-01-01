import {
  VIEW_CATEGORY_FAILURE,
  VIEW_CATEGORY_REQUEST,
  VIEW_CATEGORY_SUCCESS,
  VIEW_SUB_CATEGORY_FAILURE,
  VIEW_SUB_CATEGORY_REQUEST,
  VIEW_SUB_CATEGORY_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  categoryAllData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const categoryListReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case VIEW_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        categoryAllData: {},
        error: "",
      };
    case VIEW_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        categoryAllData: action.payload,
      };
    case VIEW_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        categoryAllData: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const subCategoryListSocialReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case VIEW_SUB_CATEGORY_REQUEST:
      return {
        ...state,
        subCategoryAllData: {},
        loading: true,
      };
    case VIEW_SUB_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        subCategoryAllData: action.payload,
      };
    case VIEW_SUB_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        subCategoryAllData: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { categoryListReducer, subCategoryListSocialReducer };
// export {categoryListReducer}
