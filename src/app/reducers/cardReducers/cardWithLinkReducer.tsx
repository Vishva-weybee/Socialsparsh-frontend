import { GET_CARD_WITH_LINK_FAILURE, GET_CARD_WITH_LINK_REQUEST, GET_CARD_WITH_LINK_SUCCESS } from "./actionTypes";
  
  const initialState = {
    loading: false,
    data: "",
    error: "",
  };
  
  interface actionObject {
    type: string;
    payload: any;
  }
  
  const cardWithLinkReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
      case GET_CARD_WITH_LINK_REQUEST:
        return {
          ...state,
          loading: true,
          data: {},
        };
      case GET_CARD_WITH_LINK_SUCCESS:
        return {
          ...state,
          loading: false,
          error: "",
          data: action.payload.data,
        };
      case GET_CARD_WITH_LINK_FAILURE:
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
  
  export { cardWithLinkReducer };
  