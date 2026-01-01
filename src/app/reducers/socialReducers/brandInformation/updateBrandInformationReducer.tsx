import { UPDATE_BRAND_INFORMATION_FAILURE, UPDATE_BRAND_INFORMATION_REQUEST, UPDATE_BRAND_INFORMATION_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  updateBrandInformation: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateBrandInformationReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_BRAND_INFORMATION_REQUEST:
      return {
        ...state,
        loading: true,
        updateBrandInformation: {},
        error: "",
      };
    case UPDATE_BRAND_INFORMATION_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateBrandInformation: action.payload,
      };
    case UPDATE_BRAND_INFORMATION_FAILURE:
      return {
        ...state,
        loading: false,
        updateBrandInformation: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateBrandInformationReducer };
