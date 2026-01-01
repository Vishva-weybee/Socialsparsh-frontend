import {
  GET_ACTIVE_CATEGORY_FAILURE,
  GET_ACTIVE_CATEGORY_REQUEST,
  GET_ACTIVE_CATEGORY_SUCCESS,
  GET_ACTIVE_SUB_CATEGORY_FAILURE,
  GET_ACTIVE_SUB_CATEGORY_REQUEST,
  GET_ACTIVE_SUB_CATEGORY_SUCCESS,
  GET_ALL_COLOURS_FAILURE,
  GET_ALL_COLOURS_REQUEST,
  GET_ALL_COLOURS_SUCCESS,
  GET_ALL_LANGUAGE_FAILURE,
  GET_ALL_LANGUAGE_REQUEST,
  GET_ALL_LANGUAGE_SUCCESS,
  GET_SELECTED_SUBCATEORY_FAILURE,
  GET_SELECTED_SUBCATEORY_REUEST,
  GET_SELECTED_SUBCATEORY_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  activeCategory: {},
  activeSubCategory: {},
  selectedSubCategory: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getActiveCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_ACTIVE_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        activeCategory: {},
        error: "",
      };
    case GET_ACTIVE_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        activeCategory: action.payload,
      };
    case GET_ACTIVE_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        activeCategory: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const getActiveSubCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_ACTIVE_SUB_CATEGORY_REQUEST:
      return {
        ...state,
        loading: true,
        activeSubCategory: {},
        error: "",
      };
    case GET_ACTIVE_SUB_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        activeSubCategory: action.payload,
      };
    case GET_ACTIVE_SUB_CATEGORY_FAILURE:
      return {
        ...state,
        loading: false,
        activeSubCategory: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const getSelectedSubCategoryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_SELECTED_SUBCATEORY_REUEST:
      return {
        ...state,
        loading: true,
        selectedSubCategory: {},
        error: "",
      };
    case GET_SELECTED_SUBCATEORY_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        selectedSubCategory: action.payload,
      };
    case GET_SELECTED_SUBCATEORY_FAILURE:
      return {
        ...state,
        loading: false,
        selectedSubCategory: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const getAllLanguagesReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_ALL_LANGUAGE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_ALL_LANGUAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        allLanguages: action.payload,
      };
    case GET_ALL_LANGUAGE_FAILURE:
      return {
        ...state,
        loading: false,
        allLanguages: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

const getAllColoursReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_ALL_COLOURS_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_ALL_COLOURS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        allColours: action.payload,
      };
    case GET_ALL_COLOURS_FAILURE:
      return {
        ...state,
        loading: false,
        allColours: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getActiveCategoryReducer, getAllLanguagesReducer, getActiveSubCategoryReducer, getAllColoursReducer, getSelectedSubCategoryReducer };
