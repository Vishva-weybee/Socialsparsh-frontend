import {
  GET_CATEGORY_FAILURE,
  GET_CATEGORY_REQUEST,
  GET_CATEGORY_SUCCESS,
  GET_SUB_CATEGORY_FAILURE,
  GET_SUB_CATEGORY_REQUEST,
  GET_SUB_CATEGORY_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  category: {},
  subCategory: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        category: {},
        subCategory: {},
        error: "",
      };
    case GET_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        category: action.payload,
      };
    case GET_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        category: {},
        subCategory: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const getSubCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_SUB_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_SUB_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        subCategory: action.payload,
      };
    case GET_SUB_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        subCategory: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getCategoryReducer, getSubCategoryReducer };
