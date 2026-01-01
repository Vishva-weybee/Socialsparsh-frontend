import { GET_CUSTOM_PAGE_BY_ID_FAILURE, GET_CUSTOM_PAGE_BY_ID_SUCCESS, GET_CUSTOM_PAGE_BY_ID_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  customById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getCustomPageByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CUSTOM_PAGE_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_CUSTOM_PAGE_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        customById: action.payload,
        error: "",
      };
    case GET_CUSTOM_PAGE_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        customById: "",
      };

    default:
      return state;
  }
};

export { getCustomPageByIdReducer };
