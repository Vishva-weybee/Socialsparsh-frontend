import {
  ADD_CATEGORY_FAILURE,
  ADD_CATEGORY_REQUEST,
  ADD_CATEGORY_SUCCESS,
  ADD_SUB_CATEGORY_FAILURE,
  ADD_SUB_CATEGORY_REQUEST,
  ADD_SUB_CATEGORY_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  categoryData: {},
  subCategoryData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const categoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case ADD_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        categoryData: action.payload,
      };
    case ADD_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        categoryData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

const subCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_SUB_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case ADD_SUB_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        subCategoryData: action.payload,
      };
    case ADD_SUB_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        subCategoryData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { categoryReducer, subCategoryReducer };
