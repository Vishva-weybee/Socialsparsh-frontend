import React from 'react'
import { GET_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE, GET_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST, GET_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS,} from '../actionTypes';
export interface initialState {
    loading: boolean;
    imagesave: any;
    error: any;
  }
  
  const initialState = {
    messages: [],
    loading: false,
  };
  
  const getRegisterWhatsAppBot = (state = initialState, action: any) => {
    switch (action.type) {
      case GET_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST:
        return {
          loading: true,
        };
  
      case GET_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS:
        return {
          data:action.payload.data
        };
  
      case GET_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE:
        return {
          error: action.payload.err,
        };
      default:
        return state;
    }
  };
  
  export default  getRegisterWhatsAppBot  ;