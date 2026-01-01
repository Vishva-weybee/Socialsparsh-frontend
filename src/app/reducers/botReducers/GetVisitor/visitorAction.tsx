import {
  DELETE_BOT_VISITOR_FAILURE,
  DELETE_BOT_VISITOR_REQUEST,
  DELETE_BOT_VISITOR_SUCCESS,
  GET_BOT_LEAD_MESSAGE_FAILURE,
  GET_BOT_LEAD_MESSAGE_REQUEST,
  GET_BOT_LEAD_MESSAGE_SUCCESS,
  GET_BOT_VISITOR_FAILURE,
  GET_BOT_VISITOR_REQUEST,
  GET_BOT_VISITOR_SUCCESS,
  GET_VISITOR_CHAT_FAILURE,
  GET_VISITOR_CHAT_REQUEST,
  GET_VISITOR_CHAT_SUCCESS,
} from "../actionTypes";
import {
  DeleteVisitorByBot,
  GetAllLeadMessagesByBot,
  GetAllVisitorByBot,
  GetAllVisitorByUser,
  GetVisitorConvo,
} from "./visitorService";

const request = (type: string) => {
  return { type: type };
};
const success = (type: string, data: object) => {
  return { type: type, payload: data };
};
const failure = (type: string, err: any) => {
  return { type: type, payload: err };
};

export const getVisitorsByBot = (searchObj: any) => {
  return (dispatch: any) => {
    dispatch(request(GET_BOT_VISITOR_REQUEST));
    GetAllVisitorByBot(searchObj).then(
      (result: any) => {
        dispatch(success(GET_BOT_VISITOR_SUCCESS, result.data.data));
      },
      (err: any) => {
        dispatch(failure(GET_BOT_VISITOR_FAILURE, err.message));
      }
    );
  };
};

export const getLeadMessagesByBot = (botId: string | number) => {
  return (dispatch: any) => {
    dispatch(request(GET_BOT_LEAD_MESSAGE_REQUEST));
    GetAllLeadMessagesByBot(botId).then(
      (result: any) => {
        dispatch(success(GET_BOT_LEAD_MESSAGE_SUCCESS, result.data));
      },
      (err: any) => {
        dispatch(failure(GET_BOT_LEAD_MESSAGE_FAILURE, err.message));
      }
    );
  };
};


export const deleteVisitorByBot = (botId: number , callBack? : Function , errCallBack? : Function) => {
  return (dispatch: any) => {
    dispatch(request(DELETE_BOT_VISITOR_REQUEST));
    DeleteVisitorByBot(botId).then(
      (result: any) => {
        dispatch(success(DELETE_BOT_VISITOR_SUCCESS, result.data));
        callBack && callBack();
      },
      (err: any) => {
        dispatch(failure(DELETE_BOT_VISITOR_FAILURE, err.message));
        errCallBack && errCallBack();
      }
    );
  };
};

export const getVisitorChat = (searchObj: any) => {
  return (dispatch: any) => {
    dispatch(request(GET_VISITOR_CHAT_REQUEST));
    GetVisitorConvo(searchObj).then(
      (result: any) => {
        dispatch(success(GET_VISITOR_CHAT_SUCCESS, result.data.data));
      },
      (err: any) => {
        dispatch(failure(GET_VISITOR_CHAT_FAILURE, err.message));
      }
    );
  };
};
