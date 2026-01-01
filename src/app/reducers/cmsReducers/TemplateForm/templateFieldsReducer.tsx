import { TEMPLATE_FIELDS_FAILURE, TEMPLATE_FIELDS_SUCCESS, TEMPLATE_FIELDS_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  fields: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const TemplateFieldsReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case TEMPLATE_FIELDS_REQUEST:
      return {
        // ...state,
        loading: true,
      };
    case TEMPLATE_FIELDS_SUCCESS:
      return {
        ...state,
        loading: false,
        fields: action.payload,
        error: "",
      };
    case TEMPLATE_FIELDS_FAILURE:
      return {
        ...state,
        loading: false,
        fields: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { TemplateFieldsReducer };
