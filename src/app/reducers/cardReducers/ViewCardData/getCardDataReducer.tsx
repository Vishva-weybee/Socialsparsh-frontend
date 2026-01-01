import {
  GET_CARD_DATA_FAILURE,
  GET_CARD_DATA_REQUEST,
  GET_CARD_DATA_SUCCESS,
  GET_COPY_CARD_DATA_FAILURE,
  GET_COPY_CARD_DATA_REQUEST,
  GET_COPY_CARD_DATA_SUCCESS,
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

const getCardDataReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CARD_DATA_REQUEST:
      return {  
        ...state,
        loading: true,
      };
    case GET_CARD_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        cardData: action.payload.data,
      };

    case GET_CARD_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    // For copy card data
      case GET_COPY_CARD_DATA_REQUEST:
      return {  
        ...state,
        loading: true,
      };
    case GET_COPY_CARD_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        cardData: action.payload.data,
      };

    case GET_COPY_CARD_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getCardDataReducer };
