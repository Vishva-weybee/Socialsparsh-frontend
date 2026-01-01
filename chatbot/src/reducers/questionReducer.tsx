import {
  GET_NEXT_MSG_FAILURE,
  GET_NEXT_MSG_REQUEST,
  GET_NEXT_MSG_SUCCESS,
} from "./actionTypes";

export interface action {
  type: string;
  payload: any;
}

export interface initialState {
  loading: boolean;
  question: any;
  error: string;
}

const initialState: initialState = {
  loading: false,
  question: {},
  error: "",
};

const questionReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_NEXT_MSG_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case GET_NEXT_MSG_SUCCESS:
      return {
        loading: false,
        question: action.payload,
        error: "",
      };

    case GET_NEXT_MSG_FAILURE:
      return {
        loading: false,
        question: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export default questionReducer;
