import {
  GET_ALL_PAYMENT_METHOD_FAILURE,
  GET_ALL_PAYMENT_METHOD_REQUEST,
  GET_ALL_PAYMENT_METHOD_SUCCESS,
} from "./actionTypes";

interface initialState {
  loading: boolean;
  paymentMethods: any;
  error: string;
}

const initialState: initialState = {
  loading: false,
  paymentMethods: {},
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const PaymentMethodReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_ALL_PAYMENT_METHOD_REQUEST:
      return {
        loading: true,
      };
    case GET_ALL_PAYMENT_METHOD_SUCCESS:
      return {
        ...state,
        loading: false,
        paymentMethods: action.payload,
        error: "",
      };
    case GET_ALL_PAYMENT_METHOD_FAILURE:
      return {
        ...state,
        loading: false,
        paymentMethods: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export default PaymentMethodReducer;
