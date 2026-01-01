import { SEND_USER_MESSAGE, SEND_BOT_MESSAGE } from "../actionTypes";

export interface initialState {
  messages: object;
  loading: boolean;
}

const initialState = {
  messages: [],
  loading: false,
};

const testFlowReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SEND_BOT_MESSAGE:
      return {
        loading: true,
        messages: [...state.messages, action.payload],
      };

    case SEND_USER_MESSAGE:
      return {
        loading: false,
        messages: [state.messages, action.payload],
      };

    default:
      return state;
  }
};

export default testFlowReducer;
