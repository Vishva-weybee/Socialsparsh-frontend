import { TEMPLATE_BY_CATEGORY_FAILURE, TEMPLATE_BY_CATEGORY_REQUEST, TEMPLATE_BY_CATEGORY_SUCCESS } from "../actionTypes";

export interface initialState {
  loading: boolean;
  categoryWiseTemplateData: [];
  error: string;
}

const initialState: initialState = {
  loading: false,
  categoryWiseTemplateData: [],
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const templateByCategoryReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case TEMPLATE_BY_CATEGORY_REQUEST:
      return {
        loading: true,
        categoryWiseTemplateData: [],
        error: "",
      };

    case TEMPLATE_BY_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        categoryWiseTemplateData: action.payload,
      };

    case TEMPLATE_BY_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        categoryWiseTemplateData: [],
        error: action.payload,
      };

    default: {
      return state;
    }
  }
};

export { templateByCategoryReducer };
