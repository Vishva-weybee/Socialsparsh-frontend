import { UI_CATEGORY_FAILURE, UI_CATEGORY_REQUEST, UI_CATEGORY_SUCCESS } from "../actionTypes";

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

const CategoryListingReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case UI_CATEGORY_REQUEST:
      return {
        loading: true,
        categoryArr: {},
      };

    case UI_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        categoryArr: action.payload,
      };

    case UI_CATEGORY_FAILURE:
      return {
        loading: false,
        categoryArr: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { CategoryListingReducer };
