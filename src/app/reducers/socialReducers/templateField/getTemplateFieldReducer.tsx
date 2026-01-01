import { GET_TEMPLATE_FIELD_FAILURE, GET_TEMPLATE_FIELD_SUCCESS, GET_TEMPLATE_FIELD_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  templateField: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTemplateFieldReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEMPLATE_FIELD_REQUEST:
      return {
        ...state,
        loading: true,
        templateField: {},
        error: "",
      };
    case GET_TEMPLATE_FIELD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateField: action.payload,
      };
    case GET_TEMPLATE_FIELD_FAILURE:
      return {
        ...state,
        loading: false,
        templateField: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getTemplateFieldReducer };
