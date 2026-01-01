import {
  customizeShowToastMessageError,
  customizeShowToastMessageSuccess,
  showToastMessageFailure,
} from "../../../helpers/helperFunction";
import {
  FETCH_CHAT_COMPONENT_FAILURE,
  FETCH_CHAT_COMPONENT_SUCCESS,
  FETCH_CHAT_COMPONENT_REQUEST,
  ADD_CHAT_FLOW,
  SET_INPUT_VALUE,
  EDIT_CHAT_MESSAGE,
  FETCH_CHAT_FLOW_REQUEST,
  FETCH_CHAT_FLOW_SUCCESS,
  FETCH_CHAT_FLOW_FAILURE,
  SET_OPTION_TARGET,
  ADD_OPTION,
  DELETE_OPTION,
  SEND_BOT_MESSAGE,
  SEND_USER_MESSAGE,
  DELETE_CHAT_MESSAGE,
  EDIT_BOT_NAME,
  EDIT_OPTION_VALUE,
  BOT_POST_CHAT_FLOW_REQUEST,
  BOT_POST_CHAT_FLOW_SUCCESS,
  BOT_POST_CHAT_FLOW_FAILURE,
  BOT_GET_BOT_DETAIL_REQUEST,
  BOT_GET_BOT_DETAIL_SUCCESS,
  BOT_GET_BOT_DETAIL_FAILURE,
  UPLOAD_IMAGE_FILE_REQUEST,
  UPLOAD_IMAGE_FILE_SUCCESS,
  UPLOAD_IMAGE_FILE_FAILURE,
  BOT_ADD_IMAGE_IN_FLOW,
  ADD_LINK_IN_FLOW,
  DELETE_LINK_IN_FLOW,
  UPDATE_LINK_TITLE,
  UPDATE_LINK_URL,
  DELETE_IMAGE_FILE_REQUEST,
  DELETE_IMAGE_FILE_SUCCESS,
  DELETE_IMAGE_FILE_FAILURE,
  REGISTER_BOT_TO_WHATSAPP_FAILURE,
  REGISTER_BOT_TO_WHATSAPP_SUCCESS,
  REGISTER_BOT_TO_WHATSAPP_REQUEST,
  GET_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE,
  GET_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS,
  GET_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST,
  CHANGE_SEQUENCE,
  MARK_AS_LEAD_QUESTION,
  DELETE_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST,
  DELETE_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS,
  DELETE_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE,
  UPDATE_ERROR_MESSAGE,
  GET_BOT_DETAILS_FOR_CREATE_BOT_FAILURE,
  GET_BOT_DETAILS_FOR_CREATE_BOT_SUCCESS,
  GET_BOT_DETAILS_FOR_CREATE_BOT_REQUEST,
  ADD_FLOW_TRIGGER,
  UPDATE_FLOW_TRIGGER,
  DELETE_FLOW_TRIGGER,
} from "../actionTypes";

import {
  GetBotDetail,
  GetBotDetailForCreateBot,
  GetChatComponents,
  GetChatFlow,
  PostChaFlow,
  deleteImageFileService,
  deleteRegisteredBotWhatsAppDetails,
  getRegisteredBotWhatsAppDetails,
  registerBotToWhatsApp,
  uploadImageFileService,
} from "./services";

const request = (type: string) => {
  return { type: type };
};
const success = (type: string, data: object) => {
  return { type: type, payload: data };
};
const failure = (type: string, err: any) => {
  return { type: type, payload: err };
};

export const fetchChatComponent = () => {
  return (dispatch: any) => {
    dispatch(request(FETCH_CHAT_COMPONENT_REQUEST));
    return GetChatComponents().then(
      (result: any) => {
        dispatch(
          success(FETCH_CHAT_COMPONENT_SUCCESS, result.data.data.records)
        );
      },
      (error: any) => {
        // showToastMessageFailure();
        dispatch(failure(FETCH_CHAT_COMPONENT_FAILURE, error.message));
      }
    );
  };
};

const fetchChatFlowSuccess = (data: any) => {
  const clone = data.map((x: any) => {
    const temp = (({ questionType, ...i }) => i)(x);
    return temp;
  });
  return {
    type: FETCH_CHAT_FLOW_SUCCESS,
    payload: {
      data,
      clone,
    },
  };
};

export const fetchChatFlow = (id: any) => {
  return (dispatch: any) => {
    dispatch(request(FETCH_CHAT_FLOW_REQUEST));
    return GetChatFlow(id).then(
      (result: any) => {
        const data = result.data.data.records.map((chat: any, index: any) => ({
          ...chat,
          sequence: index + 1,
        }));
        dispatch(fetchChatFlowSuccess(data));
      },
      (error: any) => {
        // showToastMessageFailure();
        dispatch(failure(FETCH_CHAT_FLOW_FAILURE, error.message));
      }
    );
  };
};

export const postChatFlow = (data: any, callback?: Function) => {
  return (dispatch: any) => {
    dispatch(request(BOT_POST_CHAT_FLOW_REQUEST));
    return PostChaFlow(data).then(
      (result: any) => {
        dispatch(success(BOT_POST_CHAT_FLOW_SUCCESS, result));
        callback && callback(data);
        customizeShowToastMessageSuccess("Your changes are saved.");
      },
      (error: any) => {
        showToastMessageFailure();
        callback && callback(false, true);
        dispatch(failure(BOT_POST_CHAT_FLOW_FAILURE, error.message));
        customizeShowToastMessageSuccess(error.message);
      }
    );
  };
};

export const getBotDetail = (id: any) => {
  return (dispatch: any) => {
    dispatch(request(BOT_GET_BOT_DETAIL_REQUEST));
    return GetBotDetail(id).then(
      (result: any) => {
        const data = result.data.data.records.questions.map(
          (chat: any, index: any) => ({ ...chat, sequence: index + 1 })
        );
        dispatch(fetchChatFlowSuccess(data));
        dispatch(success(BOT_GET_BOT_DETAIL_SUCCESS, result.data.data.records));
      },
      (error: any) => {
        // showToastMessageFailure();
        dispatch(failure(BOT_GET_BOT_DETAIL_FAILURE, error.message));
      }
    );
  };
};

export const getBotDetailForCreateBot = (id: any) => {
  return (dispatch: any) => {
    dispatch(request(GET_BOT_DETAILS_FOR_CREATE_BOT_REQUEST));
    return GetBotDetailForCreateBot(id).then(
      (result: any) => {
        dispatch(
          success(
            GET_BOT_DETAILS_FOR_CREATE_BOT_SUCCESS,
            result.data.data.records
          )
        );
      },
      (error: any) => {
        // showToastMessageFailure();
        dispatch(
          failure(GET_BOT_DETAILS_FOR_CREATE_BOT_FAILURE, error.message)
        );
      }
    );
  };
};

export const uploadImageFileAction = (data: any, callback?: any) => {
  return (dispatch: any) => {
    dispatch(request(UPLOAD_IMAGE_FILE_REQUEST));
    return uploadImageFileService(data).then(
      (result: any) => {
        dispatch(success(UPLOAD_IMAGE_FILE_SUCCESS, result.data));
        callback && dispatch(callback);
      },
      (err: any) => {
        dispatch(failure(UPLOAD_IMAGE_FILE_FAILURE, err.message));
      }
    );
  };
};

export const deleteImageFileAction = (frontendId: any, callback?: any) => {
  return (dispatch: any) => {
    dispatch(request(DELETE_IMAGE_FILE_REQUEST));
    return deleteImageFileService(frontendId).then(
      (result: any) => {
        dispatch(success(DELETE_IMAGE_FILE_SUCCESS, result.data));
        callback && dispatch(callback);
      },
      (err: any) => {
        dispatch(failure(DELETE_IMAGE_FILE_FAILURE, err.message));
      }
    );
  };
};

export const addToChatFlow = (chat: any) => {
  return {
    type: ADD_CHAT_FLOW,
    payload: chat,
  };
};

export const markAsLeadQuestion = (data: any) => {
  return {
    type: MARK_AS_LEAD_QUESTION,
    payload: data,
  };
};

export const changeErrorMessageAction = (data: any) => {
  return {
    type: UPDATE_ERROR_MESSAGE,
    payload: data,
  };
};

export const changeSequance = (chat: any) => {
  return {
    type: CHANGE_SEQUENCE,
    payload: chat,
  };
};

export const editChatMessage = (
  chatCompoId: any,
  message: any,
  editableProperty: string
) => {
  return {
    type: EDIT_CHAT_MESSAGE,
    payload: {
      message,
      chatCompoId,
      editableProperty,
    },
  };
};

export const deleteChatMessage = (
  chatCompoId: any,
  compoSequence: number,
  callBack?: Function
) => {
  callBack && callBack();
  return {
    type: DELETE_CHAT_MESSAGE,
    payload: {
      chatCompoId,
      compoSequence,
      callBack,
    },
  };
};

export const editOptionValue = (
  chatCompoId: string,
  opId: number,
  opValue: string
) => {
  return {
    type: EDIT_OPTION_VALUE,
    payload: {
      chatCompoId,
      opId,
      opValue,
    },
  };
};

export const addOptions = (chatCompoId: any, data: any) => {
  return {
    type: ADD_OPTION,
    payload: {
      chatCompoId,
      data,
    },
  };
};

export const deleteOptions = (chatCompoId: any, optionID: number) => {
  return {
    type: DELETE_OPTION,
    payload: {
      chatCompoId,
      optionID,
    },
  };
};

export const setOptionTarget = (
  chatCompoId: any,
  target: string,
  optionID: number
) => {
  return {
    type: SET_OPTION_TARGET,
    payload: {
      chatCompoId,
      target,
      optionID,
    },
  };
};

export const setTheInputValue = (input_value: string) => {
  return {
    type: SET_INPUT_VALUE,
    payload: input_value,
  };
};

export const setTheBotName = (data: string) => {
  return {
    type: EDIT_BOT_NAME,
    payload: data,
  };
};

export const sendBotMessage = (msg: any) => {
  return {
    type: SEND_BOT_MESSAGE,
    payload: msg,
  };
};

export const sendUserMessage = (msg: any) => {
  return {
    type: SEND_USER_MESSAGE,
    payload: msg,
  };
};

export const uploadImageInBotFlowAction = (chatCompoId: any, image: any) => {
  return {
    type: BOT_ADD_IMAGE_IN_FLOW,
    payload: {
      chatCompoId,
      image,
    },
  };
};

export const addNewLinkInFlow = (chatCompoId: any, newLink: any) => {
  return {
    type: ADD_LINK_IN_FLOW,
    payload: {
      chatCompoId,
      newLink,
    },
  };
};

export const deleteLinkFromFlow = (chatCompoId: any, linkId: any) => {
  return {
    type: DELETE_LINK_IN_FLOW,
    payload: {
      chatCompoId,
      linkId,
    },
  };
};

export const updateLinkTitleInFlow = (
  chatCompoId: any,
  linkId: any,
  linktitle: string
) => {
  return {
    type: UPDATE_LINK_TITLE,
    payload: {
      chatCompoId,
      linkId,
      linktitle,
    },
  };
};

export const updateLinkUrlInFlow = (
  chatCompoId: any,
  linkId: any,
  linkurl: string
) => {
  return {
    type: UPDATE_LINK_URL,
    payload: {
      chatCompoId,
      linkId,
      linkurl,
    },
  };
};

export const registerBotToWhatsAppAction = (data: any, callBack: any) => {
  return (dispatch: any) => {
    dispatch(request(REGISTER_BOT_TO_WHATSAPP_REQUEST));
    return registerBotToWhatsApp(data).then(
      (result: any) => {
        dispatch(success(REGISTER_BOT_TO_WHATSAPP_SUCCESS, result.data));
        callBack && dispatch(callBack);
        customizeShowToastMessageSuccess("Bot Connected");
      },
      (err: any) => {
        dispatch(failure(REGISTER_BOT_TO_WHATSAPP_FAILURE, err.message));
        customizeShowToastMessageError(err.response.data.data.records.error);
      }
    );
  };
};

export const getRegisteredBotWhatsAppDetailsAction = (data: any) => {
  return (dispatch: any) => {
    dispatch(request(GET_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST));
    return getRegisteredBotWhatsAppDetails(data).then(
      (result: any) => {
        dispatch(
          success(GET_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS, result.data)
        );
      },
      (err: any) => {
        dispatch(
          failure(GET_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE, err.message)
        );
        customizeShowToastMessageError(err.message);
      }
    );
  };
};

export const deleteRegisteredBotWhatsAppDetailsAction = (
  data: any,
  callBack: any
) => {
  return (dispatch: any) => {
    dispatch(request(DELETE_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST));
    return deleteRegisteredBotWhatsAppDetails(data).then(
      (result: any) => {
        dispatch(
          success(DELETE_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS, result.data)
        );
        customizeShowToastMessageSuccess("Bot Disconnected");

        callBack();
      },
      (err: any) => {
        dispatch(
          failure(DELETE_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE, err.message)
        );
        customizeShowToastMessageError(err.message);
      }
    );
  };
};

// Trigger Text Actions
export const addFlowTrigger = (chatCompoId: string, triggerData: any) => {
  return {
    type: ADD_FLOW_TRIGGER,
    payload: {
      chatCompoId,
      triggerData,
    },
  };
};

export const updateFlowTrigger = (
  chatCompoId: string,
  triggerId: number,
  triggerData: any
) => {
  return {
    type: UPDATE_FLOW_TRIGGER,
    payload: {
      chatCompoId,
      triggerId,
      triggerData,
    },
  };
};

export const deleteFlowTrigger = (chatCompoId: string, triggerId: number) => {
  return {
    type: DELETE_FLOW_TRIGGER,
    payload: {
      chatCompoId,
      triggerId,
    },
  };
};
