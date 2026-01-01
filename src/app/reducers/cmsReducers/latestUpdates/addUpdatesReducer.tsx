import { POST_UPDATE_REQUEST, POST_UPDATE_SUCCESS, POST_UPDATE_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  res: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const addUpdatesReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case POST_UPDATE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case POST_UPDATE_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
        error: "",
      };
    case POST_UPDATE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        res: "",
      };

    default:
      return state;
  }
};

export { addUpdatesReducer };
