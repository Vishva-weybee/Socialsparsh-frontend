import { UI_RELATED_CATEGORY_FAILURE, UI_RELATED_CATEGORY_SUCCESS, UI_RELATED_CATEGORY_REQUEST } from "../actionTypes";

export interface initialState {
  loading: boolean;
  categoryArr: {};
  error: string;
}

const initialState: initialState = {
  loading: false,
  categoryArr: {},
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const RelatedCategoryReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case UI_RELATED_CATEGORY_REQUEST:
      return {
        loading: true,
        categoryArr: {},
      };

    case UI_RELATED_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        categoryArr: action.payload,
      };

    case UI_RELATED_CATEGORY_FAILURE:
      return {
        loading: false,
        categoryArr: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { RelatedCategoryReducer };
