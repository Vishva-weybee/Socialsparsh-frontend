import { VIEW_TEMPLATE_FAILURE, VIEW_TEMPLATE_REQUEST, VIEW_TEMPLATE_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  templateAllData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const templateListReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case VIEW_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        templateAllData: {},
        error: "",
      };
    case VIEW_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateAllData: action.payload,
      };
    case VIEW_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        templateAllData: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { templateListReducer };
