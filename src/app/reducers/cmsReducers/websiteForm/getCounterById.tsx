import {
  GET_COUNTER_REQUEST,
  GET_COUNTER_SUCCESS,
  GET_COUNTER_FAILURE,
  GET_COUNTER_BY_ID_FAILURE,
  GET_COUNTER_BY_ID_SUCCESS,
  GET_COUNTER_BY_ID_REQUEST,
} from "../actionTypes";

const initialState = {
  loading: false,
  counterById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getCounterByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_COUNTER_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_COUNTER_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        counterById: action.payload,
        error: "",
      };
    case GET_COUNTER_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        counterById: "",
      };

    default:
      return state;
  }
};

export { getCounterByIdReducer };
