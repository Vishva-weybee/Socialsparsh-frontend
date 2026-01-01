import {
  GET_SUBSCRIBERS_FAILURE,
  GET_SUBSCRIBERS_REQUEST,
  GET_SUBSCRIBERS_SUCCESS,
} from "../cmsReducers/actionTypes";
import { GetAllSubscriptionPlans } from "./subscriptionPlanService";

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

export const getAllSubscriptionPlans = () => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_SUBSCRIBERS_REQUEST));
    GetAllSubscriptionPlans().then(
      (result: any) => {
        dispatch(fetchSuccess(GET_SUBSCRIBERS_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_SUBSCRIBERS_FAILURE, error));
      }
    );
  };
};
