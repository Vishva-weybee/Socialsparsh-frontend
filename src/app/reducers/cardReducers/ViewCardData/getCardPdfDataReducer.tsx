import {
    GET_CARD_PDF_DATA_FAILURE,
    GET_CARD_PDF_DATA_REQUEST,
    GET_CARD_PDF_DATA_SUCCESS,
  } from "../actionTypes";
  
  const initialState = {
    loading: false,
    cardPdfData: {},
    error: "",
  };
  
  interface actionObject {
    type: string;
    payload: any;
  }
  
  const getCardPdfDataReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {

        // For card pdf data
        case GET_CARD_PDF_DATA_REQUEST:
        return {  
          ...state,
          loading: true,
        };
      case GET_CARD_PDF_DATA_SUCCESS:
        return {
          ...state,
          loading: false,
          error: "",
          cardPdfData: action.payload.data,
        };
  
      case GET_CARD_PDF_DATA_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      default:
        return state;
    }
  };
  
  export { getCardPdfDataReducer };
  