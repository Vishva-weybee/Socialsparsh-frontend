import { PREVIEW_TEMPLATE_REQUEST, PREVIEW_TEMPLATE_SUCCESS, PREVIEW_TEMPLATE_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  data: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const previewTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case PREVIEW_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case PREVIEW_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: "",
      };
    case PREVIEW_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        data: "",
      };

    default:
      return state;
  }
};

export { previewTemplateReducer };
