import React from 'react'
import { REGISTER_BOT_TO_WHATSAPP_FAILURE, REGISTER_BOT_TO_WHATSAPP_REQUEST, REGISTER_BOT_TO_WHATSAPP_SUCCESS } from '../actionTypes';
export interface initialState {
    loading: boolean;
    imagesave: any;
    error: any;
  }
  
  const initialState = {
    messages: [],
    loading: false,
  };
  
  const registeBotToWhatsApp = (state = initialState, action: any) => {
    switch (action.type) {
      case REGISTER_BOT_TO_WHATSAPP_REQUEST:
        return {
          loading: true,
        };
  
      case REGISTER_BOT_TO_WHATSAPP_SUCCESS:
        return {
          data:action.payload
        };
  
      case REGISTER_BOT_TO_WHATSAPP_FAILURE:
        return {
          error: action.payload,
        };
  
      default:
        return state;
    }
  };
  
  export default  registeBotToWhatsApp  ;