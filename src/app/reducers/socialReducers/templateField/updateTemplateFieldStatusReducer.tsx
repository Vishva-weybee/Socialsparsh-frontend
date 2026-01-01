import { UPDATE_TEMPLATE_FIELD_STATUS_FAILURE, UPDATE_TEMPLATE_FIELD_STATUS_SUCCESS, UPDATE_TEMPLATE_FIELD_STATUS_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  updateTemplateFieldStatus: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTemplateFieldStatusReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TEMPLATE_FIELD_STATUS_REQUEST:
      return {
        ...state,
        loading: true,
        updateTemplateFieldStatus: {},
        error: "",
      };
    case UPDATE_TEMPLATE_FIELD_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTemplateFieldStatus: action.payload,
      };
    case UPDATE_TEMPLATE_FIELD_STATUS_FAILURE:
      return {
        ...state,
        loading: false,
        updateTemplateFieldStatus: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTemplateFieldStatusReducer };
