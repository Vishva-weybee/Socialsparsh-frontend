import {
  UI_RELATED_SUB_CATEGORY_FAILURE,
  UI_RELATED_SUB_CATEGORY_REQUEST,
  UI_RELATED_SUB_CATEGORY_SUCCESS,
} from "../actionTypes";

export interface initialState {
  loading: boolean;
  subCategory: {};
  error: string;
}

const initialState: initialState = {
  loading: false,
  subCategory: {},
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const relatedSubCategoryReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case UI_RELATED_SUB_CATEGORY_REQUEST:
      return {
        loading: true,
        subCategory: {},
        error: ""
      };

    case UI_RELATED_SUB_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        subCategory: action.payload,
        error: ""
      };

    case UI_RELATED_SUB_CATEGORY_FAILURE:
      return {
        loading: false,
        subCategory: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { relatedSubCategoryReducer };
