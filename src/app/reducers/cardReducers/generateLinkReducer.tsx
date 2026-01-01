import { GET_LINK_FAILURE, GET_LINK_REQUEST, GET_LINK_SUCCESS } from "./actionTypes";
  
  const initialState = {
    loading: false,
    vcardLink: "",
    error: "",
  };
  
  interface actionObject {
    type: string;
    payload: any;
  }
  
  const generateLinkReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
      case GET_LINK_REQUEST:
        return {
          ...state,
          loading: true,
          vcardLink: {},
        };
      case GET_LINK_SUCCESS:
        return {
          ...state,
          loading: false,
          error: "",
          vcardLink: action.payload.data,
        };
      case GET_LINK_FAILURE:
        return {
          ...state,
          loading: false,
          vcardLink: {},
          error: action.payload,
        };
      default:
        return state;
    }
  };
  
  export { generateLinkReducer };
  