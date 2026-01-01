import {
  GET_NFC_TEMPLATE_LAYOUT_BY_ID_FAILURE,
  GET_NFC_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
  GET_NFC_TEMPLATE_LAYOUT_BY_ID_REQUEST
} from "../actionTypes";

const initialState = {
  loading: false,
  frameDAta: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getNFCFrameDatabyIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_NFC_TEMPLATE_LAYOUT_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        frameDAta: {},
        error: "",
      };
    case GET_NFC_TEMPLATE_LAYOUT_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        frameDAta: action.payload,
      };
    case GET_NFC_TEMPLATE_LAYOUT_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        frameDAta: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getNFCFrameDatabyIdReducer };
