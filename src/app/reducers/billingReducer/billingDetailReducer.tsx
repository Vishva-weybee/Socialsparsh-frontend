import {
  ADD_USER_BILL_DETAILS_FAILURE,
  ADD_USER_BILL_DETAILS_REQUEST,
  ADD_USER_BILL_DETAILS_SUCCESS,
  GET_USER_BILL_DETAILS_FAILURE,
  GET_USER_BILL_DETAILS_REQUEST,
  GET_USER_BILL_DETAILS_SUCCESS,
} from "./actionTypes";

interface initialState {
  addBillLoading: boolean;
  addBillError: string;

  getBillLoading: boolean;
  billDetails: any;
  getBillError: string;
}

const initialState: initialState = {
  addBillLoading: false,
  addBillError: "",

  getBillLoading: false,
  billDetails: {},
  getBillError: "",
};

export interface action {
  type: string;
  payload: any;
}

const billingDetailReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_USER_BILL_DETAILS_REQUEST:
      return {
        ...state,
        getBillLoading: true,
      };
    case GET_USER_BILL_DETAILS_SUCCESS:
      return {
        ...state,
        getBillLoading: false,
        billDetails: action.payload,
        getBillError: "",
      };
    case GET_USER_BILL_DETAILS_FAILURE:
      return {
        ...state,
        getBillLoading: false,
        billDetails: {},
        getBillError: action.payload,
      };
    case ADD_USER_BILL_DETAILS_REQUEST:
      return {
        ...state,
        addBillLoading: true,
      };
    case ADD_USER_BILL_DETAILS_SUCCESS:
      return {
        ...state,
        addBillLoading: false,
        addBillError: "",
      };
    case ADD_USER_BILL_DETAILS_FAILURE:
      return {
        ...state,
        addBillLoading: false,
        addBillError: action.payload,
      };
    default:
      return state;
  }
};

export default billingDetailReducer;
