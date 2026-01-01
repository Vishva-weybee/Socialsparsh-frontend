import { DOWNLAOD_TEMPLATE_REQUEST, DOWNLAOD_TEMPLATE_SUCCESS, DOWNLAOD_TEMPLATE_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  error: "",
  data: {},
};

interface actionObject {
  type: string;
  payload: any;
}

const downloadTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case DOWNLAOD_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case DOWNLAOD_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        data: "",
        error: "",
      };
    case DOWNLAOD_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        error: "",
        data: {},
      };

    default:
      return state;
  }
};

export { downloadTemplateReducer };
