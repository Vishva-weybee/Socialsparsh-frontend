import React from 'react'
import { GET_BOT_DETAILS_FOR_CREATE_BOT_FAILURE, GET_BOT_DETAILS_FOR_CREATE_BOT_REQUEST, GET_BOT_DETAILS_FOR_CREATE_BOT_SUCCESS} from '../actionTypes';
export interface initialState {
    loading: boolean;
    imagesave: any;
    error: any;
  }
  
  const initialState = {
    messages: [],
    loading: false,
  };
  
  const getBotDetailsForCreateBot = (state = initialState, action: any) => {
    switch (action.type) {
      case GET_BOT_DETAILS_FOR_CREATE_BOT_REQUEST:
        return {
          loading: true,
        };
  
      case GET_BOT_DETAILS_FOR_CREATE_BOT_SUCCESS:

        return {
          data:action.payload
        };
  
      case GET_BOT_DETAILS_FOR_CREATE_BOT_FAILURE:
        return {
          error: action.payload.err,
        };
      default:
        return state;
    }
  };
  
  export default  getBotDetailsForCreateBot;