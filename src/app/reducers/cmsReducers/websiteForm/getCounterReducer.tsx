import { GET_COUNTER_REQUEST, GET_COUNTER_SUCCESS, GET_COUNTER_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  counter: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getCounterReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_COUNTER_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_COUNTER_SUCCESS:
      return {
        ...state,
        loading: false,
        counter: action.payload,
        error: "",
      };
    case GET_COUNTER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        counter: "",
      };

    default:
      return state;
  }
};

export { getCounterReducer };
