import { OTP_VERFIY_FAILURE, OTP_VERFIY_SUCCESS, OTP_VERFIY_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  error: null,
  result: {},
};

interface actionObject {
  type: string;
  payload: any;
}

const optVerfiyReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case OTP_VERFIY_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case OTP_VERFIY_SUCCESS:
      return {
        ...state,
        loading: false,
        result: action.payload,
        error: null,
      };
    case OTP_VERFIY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        result: {},
      };

    default:
      return initialState;
  }
};

export { optVerfiyReducer };
