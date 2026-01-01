import { showToastMessageFailure } from "../../../helpers/helperFunction";
import {
  DELETE_NEW_BOT_END,
  DELETE_NEW_BOT_FAIL,
  DELETE_NEW_BOT_START,
  DEPLOY_BOT_TO_WEB_FAILURE,
  DEPLOY_BOT_TO_WEB_REQUEST,
  DEPLOY_BOT_TO_WEB_SUCCESS,
  GET_BOT_NAME_FAILURE,
  GET_BOT_NAME_REQUEST,
  GET_BOT_NAME_SUCCESS,
  GET_USER_BOT_FAILURE,
  GET_USER_BOT_REUEST,
  GET_USER_BOT_SUCCESS,
  GO_TO_NEW_BOT,
} from "../actionTypes";
import {
  DeleteBot,
  DeployOnWebService,
  GetAllBotByUser,
  GetBotName,
} from "./myBotservice";

export const fetchRequest = (type: string) => {
  return {
    type: type,
  };
};
export const fetchSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
export const fetchFailure = (type: string, error: string) => {
  return {
    type: type,
    error: error,
  };
};

export const getAllBotByUser = (searchParams: any, callback?: Function) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_USER_BOT_REUEST));
    GetAllBotByUser(searchParams).then(
      (result: any) => {
        dispatch(fetchSuccess(GET_USER_BOT_SUCCESS, result));
        // callback && callback();
      },
      (error: any) => {
        showToastMessageFailure();
        dispatch(fetchFailure(GET_USER_BOT_FAILURE, error.message));
      }
    );
  };
};

export const deleteBotByUser = (id: any, callback?: Function) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(DELETE_NEW_BOT_START));
    await DeleteBot(id).then(
      (result: any) => {
        dispatch(fetchSuccess(DELETE_NEW_BOT_END, result));
        // dispatch(getAllBotByUser());
        callback && callback();
      },
      (err: any) => {
        showToastMessageFailure();
        dispatch(fetchFailure(DELETE_NEW_BOT_FAIL, err.message));
      }
    );
  };
};

export const goToNewBot = (bName: string, bColor: string) => {
  const goToNew = (data: any) => {
    return { type: GO_TO_NEW_BOT, payload: data };
  };

  return (dispatch: any) => {
    dispatch(goToNew({ bName, bColor }));
  };
};

export const getBotName = (botId: number) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(GET_BOT_NAME_REQUEST));
    await GetBotName(botId).then(
      (result: any) => dispatch(fetchSuccess(GET_BOT_NAME_SUCCESS, result)),
      (error: any) => dispatch(fetchFailure(GET_BOT_NAME_FAILURE, error))
    );
  };
};

export const deployBotOnWeb = (
  botId: number,
  data: { String: string },
  callback?: Function
) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(DEPLOY_BOT_TO_WEB_REQUEST));
    await DeployOnWebService(botId, data).then(
      (result: any) => {
        dispatch(fetchSuccess(DEPLOY_BOT_TO_WEB_SUCCESS, result));
        callback && callback();
      },
      (error: any) => {
        dispatch(fetchFailure(DEPLOY_BOT_TO_WEB_FAILURE, error));
      }
    );
  };
};
