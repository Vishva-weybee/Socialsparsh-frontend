import {
  ADD_FOOTER_TEXT_LINK_FAILURE,
  ADD_FOOTER_TEXT_LINK_SUCCESS,
  ADD_FOOTER_TEXT_LINK_REQUEST,
  DELETE_FOOTER_TEXT_LINK_FAILURE,
  DELETE_FOOTER_TEXT_LINK_SUCCESS,
  DELETE_FOOTER_TEXT_LINK_REQUEST,
} from "../actionTypes";

const initialState = {
  addTextLinkLoading: false,
  deleteTextLinkLoading: false,
  //   addTextLinkError: "",
  //   deleteTextLinkError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const textLinkReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_FOOTER_TEXT_LINK_REQUEST:
      return {
        ...state,
        addTextLinkLoading: true,
      };
    case ADD_FOOTER_TEXT_LINK_SUCCESS:
      return {
        ...state,
        addTextLinkLoading: false,
      };
    case ADD_FOOTER_TEXT_LINK_FAILURE:
      return {
        ...state,
        addTextLinkLoading: false,
      };

    case DELETE_FOOTER_TEXT_LINK_REQUEST:
      return {
        ...state,
        deleteTextLinkLoading: true,
      };
    case DELETE_FOOTER_TEXT_LINK_SUCCESS:
      return {
        ...state,
        deleteTextLinkLoading: false,
      };
    case DELETE_FOOTER_TEXT_LINK_FAILURE:
      return {
        ...state,
        deleteTextLinkLoading: false,
      };

    default:
      return state;
  }
};

export { textLinkReducer };
