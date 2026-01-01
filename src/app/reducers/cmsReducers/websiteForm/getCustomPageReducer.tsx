import { GET_CUSTOM_REQUEST, GET_CUSTOM_FAILURE, GET_CUSTOM_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  customPage: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getCustomPageReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CUSTOM_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_CUSTOM_SUCCESS:
      return {
        ...state,
        loading: false,
        customPage: action.payload,
        error: "",
      };
    case GET_CUSTOM_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        customPage: "",
      };

    default:
      return state;
  }
};

export { getCustomPageReducer };
