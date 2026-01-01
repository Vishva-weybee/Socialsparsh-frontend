import { GET_FONT_REQUEST, GET_FONT_SUCCESS, GET_FONT_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  fontList: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const fontFamilyReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_FONT_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_FONT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        fontList: action.payload,
      };
    case GET_FONT_FAILURE:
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

export { fontFamilyReducer };
