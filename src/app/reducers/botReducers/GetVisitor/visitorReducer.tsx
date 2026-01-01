import moment from "moment";
import {
  DELETE_BOT_VISITOR_FAILURE,
  DELETE_BOT_VISITOR_REQUEST,
  DELETE_BOT_VISITOR_SUCCESS,
  GET_BOT_VISITOR_FAILURE,
  GET_BOT_VISITOR_REQUEST,
  GET_BOT_VISITOR_SUCCESS,
  GET_VISITOR_CHAT_FAILURE,
  GET_VISITOR_CHAT_REQUEST,
  GET_VISITOR_CHAT_SUCCESS,
} from "../actionTypes";

interface initialState {
  loading: boolean;
  visitorByBot: [];
  visitorByUser: [];
  count: number;
  visitorBotErr: string;
  visitorUserErr: string;
  visitorChat: any;
  visitorChatLoading: boolean;
  visitorChatError: any;
}

const initialState = {
  loading: false,
  count: 0,
  visitorBotErr: "",
  visitorUserErr: "",
  visitorChat: [],
  visitorChatLoading: false,
  visitorChatError: "",
  data: {},
};

export interface action {
  type: string;
  payload: any;
}

// visitorByBot aa vadi key ch ene data ma convert krvi ch

const visitorReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_BOT_VISITOR_REQUEST:
      return {
        ...state,
        loading: true,
        visitorBotErr: "",
      };

    case GET_BOT_VISITOR_SUCCESS:
      return {
        ...state,
        loading: false,
        data: {
          ...action.payload,
          records: action.payload.records.map((visitor: any) => {
            return {
              ...visitor,
              date: moment(visitor.createdDate).format("DD-MM-YYYY hh:mm A"),
            };
          }),
        },
        count: action.payload?.VisitorCount,
        visitorBotErr: "",
        success: true,
      };

    case GET_BOT_VISITOR_FAILURE:
      return {
        ...state,
        loading: false,
        data: [],
        visitorBotErr: action.payload,
      };

    case GET_VISITOR_CHAT_REQUEST:
      return {
        ...state,
        visitorChatLoading: true,
        visitorChatError: "",
      };

    case GET_VISITOR_CHAT_SUCCESS:
      return {
        ...state,
        visitorChatLoading: false,
        visitorChat: action.payload,
        visitorChatError: "",
      };

    case GET_VISITOR_CHAT_FAILURE:
      return {
        ...state,
        visitorChatLoading: false,
        visitorChat: [],
        visitorChatError: action.payload,
      };

    case DELETE_BOT_VISITOR_REQUEST :
    return {
      ...state,
      loading: true,
      visitorBotErr: "",
    };

    case DELETE_BOT_VISITOR_SUCCESS:
      return {
        ...state,
        loading: false,
        data : {...action.payload},
        visitorBotErr: "",
      };

     case DELETE_BOT_VISITOR_FAILURE:
      return {
        ...state,
        loading: false,
        visitorBotErr: action.payload,
      };

    default:
      return state;
  }
};

export default visitorReducer;
