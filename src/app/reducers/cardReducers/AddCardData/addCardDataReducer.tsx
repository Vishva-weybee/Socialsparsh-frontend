import {
  ADD_CARD_DATA_FAILURE,
  ADD_CARD_DATA_REQUEST,
  ADD_CARD_DATA_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  cardData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const addCardDataReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_CARD_DATA_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case ADD_CARD_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        cardData: action.payload,
      };
    case ADD_CARD_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        cardData: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { addCardDataReducer };
