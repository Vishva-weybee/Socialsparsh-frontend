import { GET_NFC_FRAME_FAILURE, GET_NFC_FRAME_SUCCESS, GET_NFC_FRAME_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  framesList: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getNFCframeDataReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_NFC_FRAME_REQUEST:
      return {
        ...state,
        loading: true,
        framesList: {},
        error: "",
      };
    case GET_NFC_FRAME_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        framesList: action.payload,
      };
    case GET_NFC_FRAME_FAILURE:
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

export { getNFCframeDataReducer };
