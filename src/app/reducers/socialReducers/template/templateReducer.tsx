import { ADD_TEMPLATE_FAILURE, ADD_TEMPLATE_REQUEST, ADD_TEMPLATE_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  templateData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const templateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case ADD_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateData: action.payload,
      };
    case ADD_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        templateData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { templateReducer };
