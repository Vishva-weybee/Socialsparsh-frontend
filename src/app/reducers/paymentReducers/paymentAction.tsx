import {
  GET_ALL_PAYMENT_METHOD_FAILURE,
  GET_ALL_PAYMENT_METHOD_REQUEST,
  GET_ALL_PAYMENT_METHOD_SUCCESS,
} from "./actionTypes";
import { GetAllPaymentMethods } from "./paymentService";

const fetchRequest = (type: string) => {
  return {
    type: type,
  };
};
const fetchSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const fetchFailure = (type: string, error: string) => {
  return {
    type: type,
    error: error,
  };
};

export const getAllPaymentMethod = () => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_ALL_PAYMENT_METHOD_REQUEST));
    GetAllPaymentMethods().then(
      (result: any) => {
        dispatch(fetchSuccess(GET_ALL_PAYMENT_METHOD_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_ALL_PAYMENT_METHOD_FAILURE, error));
      }
    );
  };
};
