import {
  ADD_BRAND_INFORMATION_DATA_FAILURE,
  ADD_BRAND_INFORMATION_DATA_REQUEST,
  ADD_BRAND_INFORMATION_DATA_SUCCESS,
  ADD_BRAND_INFORMATION_FAILURE,
  ADD_BRAND_INFORMATION_REQUEST,
  ADD_BRAND_INFORMATION_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  brandInformationData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const brandInformationDataReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_BRAND_INFORMATION_DATA_REQUEST:
      return {
        ...state,
        loading: true,
        brandInformationData: {},
        error: "",
      };
    case ADD_BRAND_INFORMATION_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        brandInformationData: action.payload,
      };
    case ADD_BRAND_INFORMATION_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        brandInformationData: {},
        error: action.payload,
      };
    default:
      return state;
  }
};
const brandInformationReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_BRAND_INFORMATION_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case ADD_BRAND_INFORMATION_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        brandInformationData: action.payload.data,
      };
    case ADD_BRAND_INFORMATION_FAILURE:
      return {
        ...state,
        loading: false,
        brandInformationData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { brandInformationReducer, brandInformationDataReducer };
