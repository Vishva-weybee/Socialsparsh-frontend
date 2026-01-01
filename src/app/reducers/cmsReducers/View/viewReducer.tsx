import { VIEW_TEMPLATE_REQUEST, VIEW_TEMPLATE_SUCCESS, VIEW_TEMPLATE_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  viewInfo: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

export const viewTemplateReducer = (state = initialState, actions: actionObject) => {
  switch (actions.type) {
    case VIEW_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        viewInfo: {},
      };
    case VIEW_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        viewInfo: actions.payload,
      };
    case VIEW_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        viewInfo: {},
        error: actions.payload,
      };
    default:
      return state;
  }
};
