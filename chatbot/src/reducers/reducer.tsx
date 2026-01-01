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

export interface action {
  type: string;
  payload: any;
}

export interface questionOption {
  id: number;
  value: string;
  questionId: number;
  nextQuestionIndex: number;
  target: string;
}

export interface chatFlowModel {
  id: number;
  question: string;
  options: questionOption[];
  componentTypeId: number;
  chatBotId: number;
  questionType: string;
  frontendId: string;
  inputType: any;
  sequence: number;
  nextQuestionIndex: number;
  target: string;
}

export interface initialState {
  loading: boolean;
  chatFlow?: chatFlowModel[];
  botName?: string;
  botColor?: string;
  visitorUid?: string;
  botId?: number;
  avatar?: any;
  questionLoading: boolean;
  question: any;
  questionError: string;
  previousChat: any;
}

const initialState: initialState = {
  loading: false,
  chatFlow: [],
  botName: "",
  botColor: "",
  visitorUid: "",
  botId: 0,
  avatar: "",
  previousChat: {},
  questionLoading: false,
  question: {},
  questionError: "",
};

export type State = {
  cart: Array<any>;
  products: Array<any>;
};

const reducer = (state = initialState, action: action) => {
  switch (action.type) {
    case CHAT_FLOW_START:
      return {
        ...state,
        loading: true,
      };

    case CHAT_FLOW_END:
      return {
        ...state,
        loading: false,
        chatFlow: action.payload.ChatBot.questions,
        botName: action.payload.ChatBot.name,
        botColor: action.payload.ChatBot.colour,
        botId: action.payload.ChatBot.id,
        visitorUid: action.payload.Visitor.visitorUUId,
        avatar: action.payload.ChatBot.avatar,
        previousChat: action.payload.PreviousChat,
      };

    case CHAT_FLOW_FAIL:
      return {
        ...state,
        loading: false,
        chatFlow: [],
        botName: "",
        botColor: "",
      };

    case SAVE_CONVERSATION_START:
      return {
        ...state,
      };

    case SAVE_CONVERSATION_END:
      return {
        ...state,
      };

    case SAVE_CONVERSATION_FAIL:
      return {
        ...state,
      };

    case GET_NEXT_MSG_REQUEST:
      return {
        ...state,
        questionLoading: true,
      };

    case GET_NEXT_MSG_SUCCESS:
      return {
        ...state,
        questionLoading: false,
        question: action.payload.data,
        questionError: "",
      };

    case GET_NEXT_MSG_FAILURE:
      return {
        ...state,
        questionLoading: false,
        question: {},
        questionError: action.payload,
      };

    default:
      return state;
  }
};

export default reducer;
