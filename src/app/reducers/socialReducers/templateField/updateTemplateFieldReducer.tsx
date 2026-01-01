import { UPDATE_TEMPLATE_FIELD_FAILURE, UPDATE_TEMPLATE_FIELD_SUCCESS, UPDATE_TEMPLATE_FIELD_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  updateTemplateField: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTemplateFieldReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TEMPLATE_FIELD_REQUEST:
      return {
        ...state,
        loading: true,
        updateTemplateField: {},
        error: "",
      };
    case UPDATE_TEMPLATE_FIELD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTemplateField: action.payload,
      };
    case UPDATE_TEMPLATE_FIELD_FAILURE:
      return {
        ...state,
        loading: false,
        updateTemplateField: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTemplateFieldReducer };
