import { GET_TEMPLATE_LAYOUT_FAILURE, GET_TEMPLATE_LAYOUT_SUCCESS, GET_TEMPLATE_LAYOUT_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  templateLayout: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTemplateLayoutReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEMPLATE_LAYOUT_REQUEST:
      return {
        ...state,
        loading: true,
        templateLayout: {},
        error: "",
      };
    case GET_TEMPLATE_LAYOUT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateLayout: action.payload,
      };
    case GET_TEMPLATE_LAYOUT_FAILURE:
      return {
        ...state,
        loading: false,
        templateLayout: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getTemplateLayoutReducer };
