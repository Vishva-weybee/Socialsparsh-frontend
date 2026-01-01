import {
  GET_USER_TEMPLATE_BY_ID_LIST_FAILURE,
  GET_USER_TEMPLATE_BY_ID_LIST_REQUEST,
  GET_USER_TEMPLATE_BY_ID_LIST_SUCCESS,
  GET_USER_TEMPLATE_LIST_FAILURE,
  GET_USER_TEMPLATE_LIST_REQUEST,
  GET_USER_TEMPLATE_LIST_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  userTemplateData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const userTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_USER_TEMPLATE_LIST_REQUEST:
      return {
        ...state,
        loading: true,
        userTemplateData: {},
        error: "",
      };
    case GET_USER_TEMPLATE_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        userTemplateData: action.payload,
      };
    case GET_USER_TEMPLATE_LIST_FAILURE:
      return {
        ...state,
        loading: false,
        userTemplateData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};
const userTemplateByIDReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_USER_TEMPLATE_BY_ID_LIST_REQUEST:
      return {
        ...state,
        loading: true,
        userTemplateData: {},
        error: "",
      };
    case GET_USER_TEMPLATE_BY_ID_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        userTemplateData: action.payload,
      };
    case GET_USER_TEMPLATE_BY_ID_LIST_FAILURE:
      return {
        ...state,
        loading: false,
        userTemplateData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { userTemplateReducer, userTemplateByIDReducer };
