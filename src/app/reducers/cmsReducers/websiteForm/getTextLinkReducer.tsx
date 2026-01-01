import { GET_FOOTER_TEXT_LINK_FAILURE, GET_FOOTER_TEXT_LINK_REQUEST, GET_FOOTER_TEXT_LINK_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  textLink: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTextLinkReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_FOOTER_TEXT_LINK_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_FOOTER_TEXT_LINK_SUCCESS:
      return {
        ...state,
        loading: false,
        textLink: action.payload,
        error: "",
      };
    case GET_FOOTER_TEXT_LINK_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        textLink: "",
      };

    default:
      return state;
  }
};

export { getTextLinkReducer };
