import { GET_NFC_FONT_REQUEST, GET_NFC_FONT_SUCCESS, GET_NFC_FONT_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  fontList: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const NFCfontFamilyReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_NFC_FONT_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_NFC_FONT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        fontList: action.payload,
      };
    case GET_NFC_FONT_FAILURE:
      return {
        ...state,
        loading: false,
        fontList: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { NFCfontFamilyReducer };
