import { UPDATE_TEMPLATE_FAILURE, UPDATE_TEMPLATE_REQUEST, UPDATE_TEMPLATE_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  updateTemplate: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        updateTemplate: {},
        error: "",
      };
    case UPDATE_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTemplate: action.payload,
      };
    case UPDATE_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        updateTemplate: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTemplateReducer };
