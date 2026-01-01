import {
  GET_CAPTION_BY_SUBCATEGORY_REQUEST,
  GET_CAPTION_BY_SUBCATEGORY_SUCCESS,
  GET_CAPTION_BY_SUBCATEGORY_FAILURE,
  GET_CAPTION_BY_TEMPLATE_REQUEST,
  GET_CAPTION_BY_TEMPLATE_SUCCESS,
  GET_CAPTION_BY_TEMPLATE_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  caption: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getCaptionBySubCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CAPTION_BY_SUBCATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_CAPTION_BY_SUBCATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        caption: action.payload,
      };
    case GET_CAPTION_BY_SUBCATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        caption: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

const getCaptionByTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CAPTION_BY_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_CAPTION_BY_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        caption: action.payload,
      };
    case GET_CAPTION_BY_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        caption: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getCaptionBySubCategoryReducer, getCaptionByTemplateReducer };
