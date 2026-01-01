import {
  VIEW_CARD_DATA_FAILURE,
  VIEW_CARD_DATA_REQUEST,
  VIEW_CARD_DATA_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  data: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const cardListReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case VIEW_CARD_DATA_REQUEST:
      return {
        ...state,
        loading: true,
        data: {},
      };
    case VIEW_CARD_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        data: action.payload.data,
      };
    case VIEW_CARD_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        data: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { cardListReducer };
