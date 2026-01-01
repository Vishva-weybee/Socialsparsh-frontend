import { GET_TEMPLATE_FAILURE, GET_TEMPLATE_REQUEST, GET_TEMPLATE_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  template: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        template: {},
        error: "",
      };
    case GET_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        template: action.payload,
      };
    case GET_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        template: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getTemplateReducer };
