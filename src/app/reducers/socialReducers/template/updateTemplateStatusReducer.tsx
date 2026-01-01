import { UPDATE_TEMPLATE_STATUS_FAILURE, UPDATE_TEMPLATE_STATUS_SUCCESS, UPDATE_TEMPLATE_STATUS_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  updateTemplateStatus: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTemplateStatusReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TEMPLATE_STATUS_REQUEST:
      return {
        ...state,
        loading: true,
        updateTemplateStatus: {},
        error: "",
      };
    case UPDATE_TEMPLATE_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTemplateStatus: action.payload,
      };
    case UPDATE_TEMPLATE_STATUS_FAILURE:
      return {
        ...state,
        loading: false,
        updateTemplateStatus: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTemplateStatusReducer };
