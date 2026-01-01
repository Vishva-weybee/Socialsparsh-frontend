import {
  showToastErrorMessage,
  showToastSuccessMessage,
} from "@src/app/components/pages/card/helper";
import {
  ADD_USER_BILL_DETAILS_FAILURE,
  ADD_USER_BILL_DETAILS_REQUEST,
  ADD_USER_BILL_DETAILS_SUCCESS,
  CANCEL_USER_BILL_DETAILS_FAILURE,
  CANCEL_USER_BILL_DETAILS_REQUEST,
  CANCEL_USER_BILL_DETAILS_SUCCESS,
  DELETE_USER_BILL_DETAILS_FAILURE,
  DELETE_USER_BILL_DETAILS_REQUEST,
  DELETE_USER_BILL_DETAILS_SUCCESS,
  GET_USER_BILL_DETAILS_FAILURE,
  GET_USER_BILL_DETAILS_REQUEST,
  GET_USER_BILL_DETAILS_SUCCESS,
  UPDATE_PAYMENT_REMINDER_FAILURE,
  UPDATE_PAYMENT_REMINDER_REQUEST,
  UPDATE_PAYMENT_REMINDER_SUCCESS,
  UPDATE_RENEWAL_REMINDER_FAILURE,
  UPDATE_RENEWAL_REMINDER_REQUEST,
  UPDATE_RENEWAL_REMINDER_SUCCESS,
} from "./actionTypes";
import {
  AddUserBillDetail,
  CancelUserBillDetailService,
  DeleteUserBillDetail,
  GetAllPlansByUserId,
  UpdatePaymentReminder,
  UpdateRenewalReminder,
  UpdateUserBillDetail,
} from "./billingService";
import {
  fetchFailure,
  fetchRequest,
  fetchSuccess,
} from "../botReducers/MyBot/myBotactions";

export const getUserPlanDetails = (userId: string) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_USER_BILL_DETAILS_REQUEST));
    GetAllPlansByUserId(userId).then(
      (result: any) => {
        dispatch(fetchSuccess(GET_USER_BILL_DETAILS_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_USER_BILL_DETAILS_FAILURE, error));
      }
    );
  };
};
export const updateRenewalReminder = (status: boolean, id:number, callback?: (error: any, result?: any,index?:any)=> void,index?:number ) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(UPDATE_RENEWAL_REMINDER_REQUEST));
    UpdateRenewalReminder(status,id).then(
      (result: any) => {
        dispatch(fetchSuccess(UPDATE_RENEWAL_REMINDER_SUCCESS, result));
        if (callback) {
          callback(null, result,index); // Call callback with no error and the result
        }
      },
      (error: any) => {
        dispatch(fetchFailure(UPDATE_RENEWAL_REMINDER_FAILURE, error));
        if (callback) {
          callback(error,null,index); // Call callback with the error
        }
      }
    );
  };
};
export const updatePaymentReminder = (status: boolean, id:number, callback?: (error: any, result?: any) => void) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(UPDATE_PAYMENT_REMINDER_REQUEST));
    UpdatePaymentReminder(status,id).then(
      (result: any) => {
        dispatch(fetchSuccess(UPDATE_PAYMENT_REMINDER_SUCCESS, result));
        if (callback) {
          callback(null, result); // Call callback with no error and the result
        }
      },
      (error: any) => {
        dispatch(fetchFailure(UPDATE_PAYMENT_REMINDER_FAILURE, error));
        if (callback) {
          callback(error); // Call callback with the error
        }
      }
    );
  };
};

export const addUserBillDetail = (data: any, callback: any) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(ADD_USER_BILL_DETAILS_REQUEST));
    await AddUserBillDetail(data).then(
      (result: any) => {
        dispatch(fetchSuccess(ADD_USER_BILL_DETAILS_SUCCESS, result));
        showToastSuccessMessage("User plan added successfully");
        callback();
      },
      (error: any) => {
        dispatch(fetchFailure(ADD_USER_BILL_DETAILS_FAILURE, error));
        showToastErrorMessage("Something went wrong");
      }
    );
  };
};

export const updateUserBillDetail = (data: any, callback: any) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(ADD_USER_BILL_DETAILS_REQUEST));
    await UpdateUserBillDetail(data).then(
      (result: any) => {
        dispatch(fetchSuccess(ADD_USER_BILL_DETAILS_SUCCESS, result));
        showToastSuccessMessage("User plan added successfully");
        callback();
      },
      (error: any) => {
        dispatch(fetchFailure(ADD_USER_BILL_DETAILS_FAILURE, error));
        showToastErrorMessage("Something went wrong");
      }
    );
  };
};

export const deleteUserBillDetail = (planId: number, callback?: Function) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(DELETE_USER_BILL_DETAILS_REQUEST));
    await DeleteUserBillDetail(planId).then(
      (result: any) => {
        dispatch(fetchSuccess(DELETE_USER_BILL_DETAILS_SUCCESS, result));
        showToastSuccessMessage("User Plan deleted successfully");
        callback && callback();
      },
      (error: any) => {
        dispatch(fetchFailure(DELETE_USER_BILL_DETAILS_FAILURE, error));
        showToastErrorMessage(
          error.response.data.message || "Something went wrong"
        );
      }
    );
  };
};

export const cancelUserBillDetail = (
  userId: string | undefined,
  planId: number,
  callback?: Function
) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(CANCEL_USER_BILL_DETAILS_REQUEST));
    await CancelUserBillDetailService(userId, planId).then(
      (result: any) => {
        dispatch(fetchSuccess(CANCEL_USER_BILL_DETAILS_SUCCESS, result));
        showToastSuccessMessage("User Plan canceled successfully");
        callback && callback();
      },
      (error: any) => {
        dispatch(fetchFailure(CANCEL_USER_BILL_DETAILS_FAILURE, error));
        showToastErrorMessage(
          error.response.data.message || "Something went wrong"
        );
      }
    );
  };
};
