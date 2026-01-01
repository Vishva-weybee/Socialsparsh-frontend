import { UI_TEMPLATE_DETAILS_REQUEST, UI_TEMPLATE_DETAILS_SUCCESS, UI_TEMPLATE_DETAILS_ERROR } from "../actionTypes";

export interface initialState {
  loading: boolean;
  previewDetails: {};
  error: string;
}

const initialState: initialState = {
  loading: false,
  previewDetails: {},
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const templateDetailsReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case UI_TEMPLATE_DETAILS_REQUEST:
      return {
        loading: true,
        previewDetails: {},
        error: "",
      };

    case UI_TEMPLATE_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        previewDetails: action.payload,
      };

    case UI_TEMPLATE_DETAILS_ERROR:
      return {
        ...state,
        loading: false,
        previewDetails: {},
        error: action.payload,
      };

    default: {
      return state;
    }
  }
};

export { templateDetailsReducer };
