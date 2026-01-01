import { SUBCATEGORY_LIST_REQUEST, SUBCATEGORY_LIST_SUCCESS, SUBCATEGORY_LIST_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  subCategoryList: {},
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const subCategoryListReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case SUBCATEGORY_LIST_REQUEST:
      return {
        loading: true,
        subCategoryList: {},
        error: "",
      };

    case SUBCATEGORY_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        subCategoryList: action.payload,
      };

    case SUBCATEGORY_LIST_FAILURE:
      return {
        ...state,
        loading: false,
        subCategoryList: {},
        error: action.payload,
      };

    default: {
      return state;
    }
  }
};

export { subCategoryListReducer };
