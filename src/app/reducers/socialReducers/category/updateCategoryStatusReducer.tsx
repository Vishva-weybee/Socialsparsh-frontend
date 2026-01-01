import { UPDATE_CATEGORY_STATUS_FAILURE, UPDATE_CATEGORY_STATUS_SUCCESS, UPDATE_CATEGORY_STATUS_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  updateCategoryStatus: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateCategoryStatusReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_CATEGORY_STATUS_REQUEST:
      return {
        ...state,
        loading: true,
        updateCategoryStatus: {},
        error: "",
      };
    case UPDATE_CATEGORY_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateCategoryStatus: action.payload,
      };
    case UPDATE_CATEGORY_STATUS_FAILURE:
      return {
        ...state,
        loading: false,
        updateCategoryStatus: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateCategoryStatusReducer };
