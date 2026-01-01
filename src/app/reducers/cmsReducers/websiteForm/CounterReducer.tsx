import {
  ADD_COUNTER_FAILURE,
  ADD_COUNTER_SUCCESS,
  ADD_COUNTER_REQUEST,
  DELETE_COUNTER_FAILURE,
  DELETE_COUNTER_SUCCESS,
  DELETE_COUNTER_REQUEST,
} from "../actionTypes";

const initialState = {
  addCounterLoading: false,
  deleteCounterLoading: false,
  //   addCounterError: "",
  //   deleteCounterError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const counterReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_COUNTER_REQUEST:
      return {
        ...state,
        addCounterLoading: true,
      };
    case ADD_COUNTER_SUCCESS:
      return {
        ...state,
        addCounterLoading: false,
      };
    case ADD_COUNTER_FAILURE:
      return {
        ...state,
        addCounterLoading: false,
      };

    case DELETE_COUNTER_REQUEST:
      return {
        ...state,
        deleteCounterLoading: true,
      };
    case DELETE_COUNTER_SUCCESS:
      return {
        ...state,
        deleteCounterLoading: false,
      };
    case DELETE_COUNTER_FAILURE:
      return {
        ...state,
        deleteCounterLoading: false,
      };

    default:
      return state;
  }
};

export { counterReducer };
