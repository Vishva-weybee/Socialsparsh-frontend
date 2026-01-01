import { VIEW_TEMPLATE_FIELD_FAILURE, VIEW_TEMPLATE_FIELD_SUCCESS, VIEW_TEMPLATE_FIELD_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  templateFieldAllData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const templateFieldListReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case VIEW_TEMPLATE_FIELD_REQUEST:
      return {
        ...state,
        loading: true,
        templateFieldAllData: {},
        error: "",
      };
    case VIEW_TEMPLATE_FIELD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateFieldAllData: action.payload,
      };
    case VIEW_TEMPLATE_FIELD_FAILURE:
      return {
        ...state,
        loading: false,
        templateFieldAllData: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { templateFieldListReducer };
