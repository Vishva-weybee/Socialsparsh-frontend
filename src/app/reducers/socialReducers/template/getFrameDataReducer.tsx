import { GET_FRAME_FAILURE, GET_FRAME_SUCCESS, GET_FRAME_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  framesList: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getframeDataReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_FRAME_REQUEST:
      return {
        ...state,
        loading: true,
        framesList: {},
        error: "",
      };
    case GET_FRAME_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        framesList: action.payload,
      };
    case GET_FRAME_FAILURE:
      return {
        ...state,
        loading: false,
        framesList: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getframeDataReducer };
