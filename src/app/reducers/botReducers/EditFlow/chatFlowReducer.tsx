import {
  ADD_CHAT_FLOW,
  SET_INPUT_VALUE,
  EDIT_CHAT_MESSAGE,
  FETCH_CHAT_FLOW_REQUEST,
  FETCH_CHAT_FLOW_SUCCESS,
  FETCH_CHAT_FLOW_FAILURE,
  SET_OPTION_TARGET,
  ADD_OPTION,
  DELETE_OPTION,
  DELETE_CHAT_MESSAGE,
  EDIT_BOT_NAME,
  EDIT_OPTION_VALUE,
  BOT_POST_CHAT_FLOW_FAILURE,
  BOT_POST_CHAT_FLOW_SUCCESS,
  BOT_POST_CHAT_FLOW_REQUEST,
  BOT_GET_BOT_DETAIL_REQUEST,
  BOT_GET_BOT_DETAIL_SUCCESS,
  BOT_GET_BOT_DETAIL_FAILURE,
  BOT_ADD_IMAGE_IN_FLOW,
  ADD_LINK_IN_FLOW,
  DELETE_LINK_IN_FLOW,
  UPDATE_LINK_TITLE,
  UPDATE_LINK_URL,
  CHANGE_SEQUENCE,
  MARK_AS_LEAD_QUESTION,
  UPDATE_ERROR_MESSAGE,
  EMPTY_CHAT_FLOW,
  ADD_FLOW_TRIGGER,
  UPDATE_FLOW_TRIGGER,
  DELETE_FLOW_TRIGGER,
} from "../actionTypes";

interface initialState {
  loading: boolean;

  chatFlow: object;
  inputValue: string;
  chatFlowFromAPI: object;
  errorMessage: string;
  botDetail: object;
  botName: string;
  botId: number;
  messages: object;

  saveChatFlowData: any;
  saveChatFlowError: string;

  botDetailError: string;
}
const initialState = {
  loading: false,
  chatFlow: [],
  inputValue: "",
  chatFlowFromAPI: [],
  errorMessage: "",
  botDetail: [],
  botName: "",
  botId: 0,
  messages: [],

  saveChatFlowData: {},
  saveChatFlowError: "",

  botDetailError: "",
};

interface action {
  type: string;
  payload: any;
  chatCompoId: number;
  editableProperty: string;
}

const chatFlowReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case ADD_CHAT_FLOW:
      return {
        ...state,
        chatFlow: [...state.chatFlow, action.payload],
      };

    case MARK_AS_LEAD_QUESTION:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? { ...chat, isLeadMessage: action.payload.isLeadMessage }
            : chat
        ),
      };
      break;
    case UPDATE_ERROR_MESSAGE:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? { ...chat, errorMessage: action.payload.errorMessage }
            : chat
        ),
      };
      break;

    case EDIT_CHAT_MESSAGE:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                [action.payload.editableProperty]: action.payload.message,
              }
            : chat
        ),
      };

    case CHANGE_SEQUENCE:
      return {
        ...state,
        chatFlow: [...action.payload],
      };
    case EDIT_OPTION_VALUE:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                options: chat.options.map((option: any) =>
                  (option.id ? option.id : option.optionNo) ===
                  action.payload.opId
                    ? { ...option, value: action.payload.opValue }
                    : option
                ),
              }
            : chat
        ),
      };

    case DELETE_CHAT_MESSAGE:
      return {
        ...state,
        chatFlow: state.chatFlow
          .map((chat: any) =>
            chat.componentTypeId !== 5
              ? chat.target === action.payload.chatCompoId
                ? { ...chat, target: "0", nextQuestionIndex: "0" }
                : chat
              : {
                  ...chat,
                  options: chat.options?.map((option: any) =>
                    option.target === action.payload.chatCompoId
                      ? { ...option, target: "0", nextQuestionIndex: "0" }
                      : option
                  ),
                }
          )
          .filter((chat: any) => chat.frontendId !== action.payload.chatCompoId)
          .map((chat: any) =>
            chat.sequence > action.payload.compoSequence
              ? { ...chat, sequence: Number(chat.sequence) - 1 }
              : chat
          ),
      };

    case EMPTY_CHAT_FLOW:
      return {
        ...state,
        chatFlow: [],
      };

    case ADD_OPTION:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? { ...chat, options: [...chat.options, action.payload.data] }
            : chat
        ),
      };

    case DELETE_OPTION:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                options: chat.options
                  .filter((option: any) => {
                    const changable = option.id ? option.id : option.optionNo;
                    return changable !== action.payload.optionID;
                  })
                  .map((option: any, i: number) => {
                    return { ...option, optionNo: i + 1 };
                  }),
              }
            : chat
        ),
      };

    case SET_OPTION_TARGET:
      return {
        ...state,
        chatFlow: state.chatFlow.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                options: chat.options.map((option: any) => {
                  const changable = option.id ? option.id : option.optionNo;
                  return changable === action.payload.optionID
                    ? { ...option, target: action.payload.target }
                    : option;
                }),
              }
            : chat
        ),
      };

    case SET_INPUT_VALUE:
      return {
        ...state,
        inputValue: action.payload,
      };

    case FETCH_CHAT_FLOW_REQUEST:
      return {
        loading: true,
        errorMessage: "",
      };

    case FETCH_CHAT_FLOW_SUCCESS:
      return {
        ...state,
        loading: false,
        chatFlowFromAPI: action.payload.data,
        chatFlow: action.payload.clone,
        errorMessage: "",
      };

    case FETCH_CHAT_FLOW_FAILURE:
      return {
        ...state,
        loading: false,
        errorMessage: action.payload,
      };

    case BOT_POST_CHAT_FLOW_REQUEST:
      return {
        ...state,
        loading: false,
        saveChatFlowError: "",
      };
    case BOT_POST_CHAT_FLOW_SUCCESS:
      return {
        ...state,
        loading: false,
        saveChatFlowData: action.payload,
        saveChatFlowError: "",
      };
    case BOT_POST_CHAT_FLOW_FAILURE:
      return {
        ...state,
        loading: false,
        saveChatFlowError: action.payload,
        saveChatFlowData: {},
      };

    case BOT_GET_BOT_DETAIL_REQUEST:
      return {
        ...state,
        loading: true,
        botDetailError: "",
      };
    case BOT_GET_BOT_DETAIL_SUCCESS:
      return {
        ...state,
        loading: false,
        botDetail: action.payload,
        botName: action.payload.name,
        botId: action.payload.id,
        // chatFlowFromAPI: action.payload.data,
        // chatFlow: action.payload.clone,
        botDetailError: "",
      };
    case BOT_GET_BOT_DETAIL_FAILURE:
      return {
        ...state,
        loading: false,
        botDetailError: action.payload,
      };

    case EDIT_BOT_NAME:
      return {
        ...state,
        botName: action.payload,
      };

    case BOT_ADD_IMAGE_IN_FLOW:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                imageOrFilePath: action.payload.image,
                imageOrFileName: action.payload.image.name,
              }
            : chat
        ),
      };

    case ADD_LINK_IN_FLOW:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? { ...chat, links: [...chat.links, action.payload.newLink] }
            : chat
        ),
      };

    case DELETE_LINK_IN_FLOW:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                links: chat.links.filter(
                  (link: any) =>
                    (link.id ? link.id : link.LinkNo) !== action.payload.linkId
                ),
              }
            : chat
        ),
      };

    case UPDATE_LINK_TITLE:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                links: chat.links.map((link: any) =>
                  (link.id ? link.id : link.LinkNo) === action.payload.linkId
                    ? { ...link, linkTitle: action.payload.linktitle }
                    : link
                ),
              }
            : chat
        ),
      };

    case UPDATE_LINK_URL:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                links: chat.links.map((link: any) =>
                  (link.id ? link.id : link.LinkNo) === action.payload.linkId
                    ? { ...link, linkUrl: action.payload.linkurl }
                    : link
                ),
              }
            : chat
        ),
      };

    case ADD_FLOW_TRIGGER:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                flowTriggers: [
                  ...(chat.flowTriggers || []),
                  action.payload.triggerData,
                ],
              }
            : chat
        ),
      };

    case UPDATE_FLOW_TRIGGER:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                flowTriggers: (chat.flowTriggers || []).map((trigger: any) =>
                  trigger.id === action.payload.triggerId
                    ? { ...trigger, ...action.payload.triggerData }
                    : trigger
                ),
              }
            : chat
        ),
      };

    case DELETE_FLOW_TRIGGER:
      return {
        ...state,
        chatFlow: state.chatFlow?.map((chat: any) =>
          chat.frontendId === action.payload.chatCompoId
            ? {
                ...chat,
                flowTriggers: (chat.flowTriggers || []).filter(
                  (trigger: any) => trigger.id !== action.payload.triggerId
                ),
              }
            : chat
        ),
      };

    default:
      return state;
  }
};

export default chatFlowReducer;
