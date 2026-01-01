import { GET_FOOTER_TEXT_LINK_BY_ID_FAILURE, GET_FOOTER_TEXT_LINK_BY_ID_REQUEST, GET_FOOTER_TEXT_LINK_BY_ID_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  textLinkById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTextLinkByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_FOOTER_TEXT_LINK_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_FOOTER_TEXT_LINK_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        textLinkById: action.payload,
        error: "",
      };
    case GET_FOOTER_TEXT_LINK_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        textLinkById: "",
      };

    default:
      return state;
  }
};

export { getTextLinkByIdReducer };
