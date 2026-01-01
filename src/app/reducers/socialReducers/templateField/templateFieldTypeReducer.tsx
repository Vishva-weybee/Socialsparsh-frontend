import { GET_TEMPLATE_FIELD_TYPE_FAILURE, GET_TEMPLATE_FIELD_TYPE_SUCCESS, GET_TEMPLATE_FIELD_TYPE_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  typeList: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const templateFieldTypeReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEMPLATE_FIELD_TYPE_REQUEST:
      return {
        ...state,
        loading: true,
        typeList: {},
        error: "",
      };
    case GET_TEMPLATE_FIELD_TYPE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        typeList: action.payload,
      };
    case GET_TEMPLATE_FIELD_TYPE_FAILURE:
      return {
        ...state,
        loading: false,
        typeList: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { templateFieldTypeReducer };
