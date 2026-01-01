import { GET_ACTIVE_TAG_FAILURE, GET_ACTIVE_TAG_REQUEST, GET_ACTIVE_TAG_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  activeTag: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getActiveTagReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_ACTIVE_TAG_REQUEST:
      return {
        ...state,
        loading: true,
        activeTag: {},
        error: "",
      };
    case GET_ACTIVE_TAG_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        activeTag: action.payload,
      };
    case GET_ACTIVE_TAG_FAILURE:
      return {
        ...state,
        loading: false,
        activeTag: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getActiveTagReducer };
