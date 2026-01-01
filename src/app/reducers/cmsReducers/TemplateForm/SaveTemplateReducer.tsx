import { SAVE_TEMPLATE_FAILURE, SAVE_TEMPLATE_SUCCESS, SAVE_TEMPLATE_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  data: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const saveTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case SAVE_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case SAVE_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: "",
      };
    case SAVE_TEMPLATE_FAILURE:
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

export { saveTemplateReducer };
