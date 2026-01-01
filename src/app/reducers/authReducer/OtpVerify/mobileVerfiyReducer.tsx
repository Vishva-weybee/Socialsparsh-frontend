import {
  MOBILE_VERFIY_REQUEST,
  MOBILE_VERFIY_SUCCESS,
  MOBILE_VERFIY_FAILURE,
  MOBILE_VERFIY_OTP,
  MOBILE_VERFIY_OTP_SHOW,
} from "../actionTypes";

const initialState = {
  loading: false,
  error: null,
  res: {},
  otp: false,
};

interface actionObject {
  type: string;
  payload: any;
}

const mobileVerfiyReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case MOBILE_VERFIY_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case MOBILE_VERFIY_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
        error: null,
        otp: true,
      };
    case MOBILE_VERFIY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        res: {},
      };
    case MOBILE_VERFIY_OTP:
      return {
        ...state,
        otp: false,
      };
    case MOBILE_VERFIY_OTP_SHOW:
      return { ...state, otp: true };
    default:
      return state;
  }
};

export { mobileVerfiyReducer };
