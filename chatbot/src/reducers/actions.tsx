import {
  CHAT_FLOW_END,
  CHAT_FLOW_FAIL,
  CHAT_FLOW_START,
  GET_NEXT_MSG_FAILURE,
  GET_NEXT_MSG_REQUEST,
  GET_NEXT_MSG_SUCCESS,
  SAVE_CONVERSATION_END,
  SAVE_CONVERSATION_FAIL,
  SAVE_CONVERSATION_START,
} from "./actionTypes";
import { GetFlow, GetNextMessageService, SaveConversation } from "./service";

const Request = (type: string) => {
  return {
    type: type,
  };
};
const Success = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const Failure = (type: string, error: string) => {
  return {
    type: type,
    error: error,
  };
};

export const getTheBot = (id: any, visitorUid: any) => {
  return (dispatch: any) => {
    dispatch(Request(CHAT_FLOW_START));
    return GetFlow(id, visitorUid).then(
      (result: any) => {
        dispatch(Success(CHAT_FLOW_END, result));
      },
      (err: any) => {
        dispatch(Failure(CHAT_FLOW_FAIL, err));
      }
    );
  };
};

export const saveTheUserConversation = (data: any) => {
  return (dispatch: any) => {
    dispatch(Request(SAVE_CONVERSATION_START));
    SaveConversation(data).then(
      (result: any) => {
        dispatch(Success(SAVE_CONVERSATION_END, result));
      },
      (err: any) => {
        dispatch(Failure(SAVE_CONVERSATION_FAIL, err));
      }
    );
  };
};

export const getNextMessageAction = (
  botId: number,
  questionId: number,
  userReply: any,
  target: string = "",
  visitorId: any
) => {
  return async (dispatch: any) => {
    dispatch(Request(GET_NEXT_MSG_REQUEST));
    await GetNextMessageService(
      botId,
      questionId,
      target,
      userReply,
      visitorId
    ).then(
      (result: any) => {
        dispatch(Success(GET_NEXT_MSG_SUCCESS, result));
      },
      (error: any) => {
        dispatch(Failure(GET_NEXT_MSG_FAILURE, error));
      }
    );
  };
};
