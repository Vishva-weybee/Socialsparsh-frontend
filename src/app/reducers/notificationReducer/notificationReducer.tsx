import {
  GET_NOTIFICATIONS_SETTINGS_FAILURE,
  GET_NOTIFICATIONS_SETTINGS_REQUEST,
  GET_NOTIFICATIONS_SETTINGS_SUCCESS,
  UPDATE_NOTIFICATIONS_SETTINGS_FAILURE,
  UPDATE_NOTIFICATIONS_SETTINGS_REQUEST,
  UPDATE_NOTIFICATIONS_SETTINGS_SUCCESS,
} from "./actionTypes";

interface initialState {
  loading: boolean;
  settings: any;
  error: string;

  updating: boolean;
}

const initialState: initialState = {
  loading: false,
  settings: {},
  error: "",
  updating: false,
};

export interface action {
  type: string;
  payload: any;
}

const notificationReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_NOTIFICATIONS_SETTINGS_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_NOTIFICATIONS_SETTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        settings: action?.payload,
        error: "",
      };
    case GET_NOTIFICATIONS_SETTINGS_FAILURE:
      return {
        ...state,
        loading: false,
        settings: {},
        error: action?.payload,
      };
    case UPDATE_NOTIFICATIONS_SETTINGS_REQUEST:
      return {
        ...state,
        updating: true,
      };
    case UPDATE_NOTIFICATIONS_SETTINGS_SUCCESS:
      return {
        ...state,
        updating: false,
      };
    case UPDATE_NOTIFICATIONS_SETTINGS_FAILURE:
      return {
        ...state,
        updating: false,
      };

    default:
      return state;
  }
};

export default notificationReducer;
