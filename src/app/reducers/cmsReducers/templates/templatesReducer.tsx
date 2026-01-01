import { TEMPLATE_SUCCESS, TEMPLATE_FAILURE, TEMPLATE_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  templateInfo: {},
  searchedData: [],
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const TemplateReducerCMS = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        templateInfo: action.payload,
      };
    case TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        templateInfo: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { TemplateReducerCMS };
