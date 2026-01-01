import React from 'react'
import { DELETE_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE, DELETE_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST, DELETE_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS,} from '../actionTypes';
export interface initialState {
    loading: boolean;
    imagesave: any;
    error: any;
  }
  
  const initialState = {
    messages: [],
    loading: false,
  };
  
  const deleteRegisterWhatsAppBot = (state = initialState, action: any) => {
    switch (action.type) {
      case DELETE_REGISTER_BOT_WHATSAPP_DETAILS_REQUEST:
        return {
          loading: true,
        };
  
      case DELETE_REGISTER_BOT_WHATSAPP_DETAILS_SUCCESS:
        return {
          data:action.payload.data
        };
  
      case DELETE_REGISTER_BOT_WHATSAPP_DETAILS_FAILURE:
        return {
          error: action.payload,
        };
      default:
        return state;
    }
  };
  
  export default  deleteRegisterWhatsAppBot  ;