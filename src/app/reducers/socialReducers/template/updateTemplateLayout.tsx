import { UPDATE_TEMPLATE_LAYOUT_FAILURE, UPDATE_TEMPLATE_LAYOUT_REQUEST, UPDATE_TEMPLATE_LAYOUT_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  updateTemplateLayout: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTemplateLayoutReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TEMPLATE_LAYOUT_REQUEST:
      return {
        ...state,
        loading: true,
        updateTemplateLayout: {},
        error: "",
      };
    case UPDATE_TEMPLATE_LAYOUT_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTemplateLayout: action.payload,
      };
    case UPDATE_TEMPLATE_LAYOUT_FAILURE:
      return {
        ...state,
        loading: false,
        updateTemplateLayout: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTemplateLayoutReducer };
