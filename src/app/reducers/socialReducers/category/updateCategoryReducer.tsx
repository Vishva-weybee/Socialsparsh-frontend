import {
  UPDATE_CATEGORY_FAILURE,
  UPDATE_CATEGORY_REQUEST,
  UPDATE_CATEGORY_SUCCESS,
  UPDATE_SUB_CATEGORY_FAILURE,
  UPDATE_SUB_CATEGORY_REQUEST,
  UPDATE_SUB_CATEGORY_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  updateCategory: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        updateCategory: {},
        error: "",
      };
    case UPDATE_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateCategory: action.payload,
      };
    case UPDATE_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        updateCategory: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const updateSubCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_SUB_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        updateSubCategory: {},
      };
    case UPDATE_SUB_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateSubCategory: action.payload,
      };
    case UPDATE_SUB_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        updateSubCategory: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateCategoryReducer, updateSubCategoryReducer };
