import { GET_UPDATE_REQUEST, GET_UPDATE_SUCCESS, GET_UPDATE_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  updates: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getUpdatesReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_UPDATE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_UPDATE_SUCCESS:
      return {
        ...state,
        loading: false,
        updates: action.payload,
        error: "",
      };
    case GET_UPDATE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        updates: "",
      };

    default:
      return state;
  }
};

export { getUpdatesReducer };
