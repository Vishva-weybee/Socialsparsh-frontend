import {
  GET_BOT_LEAD_MESSAGE_FAILURE,
  GET_BOT_LEAD_MESSAGE_REQUEST,
  GET_BOT_LEAD_MESSAGE_SUCCESS,
} from "../actionTypes";

interface initialState {
  loading: boolean;
  leadMessages: [];
  error: any;
}

const initialState = {
  loading: false,
  leadMessages: [],
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const leadMessageReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_BOT_LEAD_MESSAGE_REQUEST:
      return {
        ...state,
        loading: true,
        leadMessages: "",
        error: "",
      };

    case GET_BOT_LEAD_MESSAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        leadMessages: action.payload,
      };

    case GET_BOT_LEAD_MESSAGE_FAILURE:
      return {
        ...state,
        loading: false,
        leadMessages: "",
        error: action.payload,
      };

    default:
      return state;
  }
};

export default leadMessageReducer;
