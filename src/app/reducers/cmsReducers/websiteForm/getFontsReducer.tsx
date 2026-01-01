import { GET_FONTS_FAILURE, GET_FONTS_SUCCESS, GET_FONTS_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  fonts: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getFontsReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_FONTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_FONTS_SUCCESS:
      return {
        ...state,
        loading: false,
        fonts: action.payload?.webFonts,
        error: "",
      };
    case GET_FONTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        fonts: "",
      };

    default:
      return state;
  }
};

export { getFontsReducer };
