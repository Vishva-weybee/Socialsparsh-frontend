import { GET_TAG_FAILURE, GET_TAG_REQUEST, GET_TAG_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  tag: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTagReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TAG_REQUEST:
      return {
        ...state,
        loading: true,
        tag: {},
        error: "",
      };
    case GET_TAG_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        tag: action.payload,
      };
    case GET_TAG_FAILURE:
      return {
        ...state,
        loading: false,
        tag: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getTagReducer };
