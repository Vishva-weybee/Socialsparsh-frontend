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

interface initialState {
  loading: boolean;
  myBots: myBotModal[];
  newBotId: number;
  deleteBotData: any;
  deleteBotError: string;

  nameLoading: boolean;
  botName: string;
  nameError: any;
}

export interface myBotModal {
  avatar: any;
  id: number;
  name: string;
  displayName: string;
  colour: string;
  user: number;
  questions: any;
  platforms: any;
  myBotError: string;
  deployLoading: boolean;
  deployError: any;
}

const initialState = {
  loading: false,
  myBots: [],
  newBotId: 0,
  deleteBotData: {},
  deleteBotError: "",
  myBotError: "",

  nameLoading: false,
  botName: "",
  nameError: "",

  deployLoading: false,
  deployError: "",
};

export interface action {
  type: string;
  payload: any;
}

const myBotReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_USER_BOT_REUEST:
      return {
        ...state,
        loading: true,
        myBotError: "",
      };

    case GET_USER_BOT_SUCCESS:
      return {
        ...state,
        loading: false,
        myBots: action.payload,
        myBotError: "",
      };
    case GET_USER_BOT_FAILURE:
      return {
        ...state,
        loading: false,
        myBots: [],
        myBotError: action.payload,
      };

    case DELETE_NEW_BOT_START:
      return {
        ...state,
        loading: true,
        deleteBotData: {},
        deleteBotError: "",
      };

    case DELETE_NEW_BOT_END:
      return {
        ...state,
        loading: false,
        deleteBotData: action.payload,
        deleteBotError: "",
      };

    case DELETE_NEW_BOT_FAIL:
      return {
        ...state,
        loading: false,
        deleteBotData: {},
        deleteBotError: action.payload,
      };

    case GO_TO_NEW_BOT:
      let data: any = state.myBots.find(
        (bot: any) =>
          bot.name === action.payload.bName &&
          bot.colour === action.payload.bColor
      );
      return {
        ...state,
        newBotId: data?.id,
      };

    case GET_BOT_NAME_REQUEST:
      return {
        ...state,
        nameLoading: true,
      };

    case GET_BOT_NAME_SUCCESS:
      return {
        ...state,
        nameLoading: false,
        botName: action.payload,
      };

    case GET_BOT_NAME_FAILURE:
      return {
        ...state,
        nameLoading: false,
        botName: "",
        nameError: action.payload,
      };

    case DEPLOY_BOT_TO_WEB_REQUEST:
      return {
        ...state,
        deployLoading: true,
        deployError: "",
      };

    case DEPLOY_BOT_TO_WEB_SUCCESS:
      return {
        ...state,
        deployLoading: false,
        deployError: "",
      };

    case DEPLOY_BOT_TO_WEB_FAILURE:
      return {
        ...state,
        deployLoading: false,
        deployError: action.payload,
      };

    default:
      return state;
  }
};

export default myBotReducer;
