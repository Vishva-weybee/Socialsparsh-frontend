import { showToastMessageFailure } from "../../../helpers/helperFunction";
import {
  fetchFailure,
  fetchRequest,
  fetchSuccess,
} from "../MyBot/myBotactions";

import {
  COPY_BOT_FAILURE,
  COPY_BOT_REQUEST,
  COPY_BOT_SUCCESS,
  CREATE_NEW_BOT_FAILURE,
  CREATE_NEW_BOT_REQUEST,
  CREATE_NEW_BOT_SUCCESS,
} from "../actionTypes";
import { CopyBot, CreateNewBot } from "./newBotService";

export const createNewBotByUser = (
  id: any,
  data: any,
  callBack?: Function,
  errCallBack?: Function
) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(CREATE_NEW_BOT_REQUEST));
    await CreateNewBot(id, data).then(
      (result: any) => {
        dispatch(fetchSuccess(CREATE_NEW_BOT_SUCCESS, result));
        callBack && callBack(result.data.data);
      },
      (error: any) => {
        if (error.response.data.error.errorCode != 402)
          showToastMessageFailure(error.response.data.error.errorMessage);
        dispatch(
          fetchFailure(CREATE_NEW_BOT_FAILURE, error.response.data.error)
        );
        errCallBack && errCallBack(error);
      }
    );
  };
};

export const copyBotToNew = (id: number, data: any, callback?: Function ,  errCallBack?: Function) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(CREATE_NEW_BOT_REQUEST));
    await CopyBot(id, data).then(
      (result: any) => {
        dispatch(fetchSuccess(CREATE_NEW_BOT_SUCCESS, result));
        callback && callback(result.data);
      },
      (err: any) => {
        dispatch(fetchFailure(CREATE_NEW_BOT_FAILURE, err));
        errCallBack && errCallBack(err);
      }
    );
  };
};
