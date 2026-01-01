import { ADD_TEMPLATE_FIELD_FAILURE, ADD_TEMPLATE_FIELD_REQUEST, ADD_TEMPLATE_FIELD_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  templateFieldData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

export const templateFieldReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_TEMPLATE_FIELD_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case ADD_TEMPLATE_FIELD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateFieldData: action.payload,
      };
    case ADD_TEMPLATE_FIELD_FAILURE:
      return {
        ...state,
        loading: false,
        templateFieldData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};
