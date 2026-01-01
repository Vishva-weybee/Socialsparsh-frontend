import { GET_BRAND_INFORMATION_REQUEST, GET_BRAND_INFORMATION_SUCCESS, GET_BRAND_INFORMATION_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  brandInformation: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getBrandInformationReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_BRAND_INFORMATION_REQUEST:
      return {
        ...state,
        loading: true,
        brandInformation: {},
        error: "",
      };
    case GET_BRAND_INFORMATION_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        brandInformation: { ...action.payload },
      };
    case GET_BRAND_INFORMATION_FAILURE:
      return {
        ...state,
        loading: false,
        brandInformation: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getBrandInformationReducer };
