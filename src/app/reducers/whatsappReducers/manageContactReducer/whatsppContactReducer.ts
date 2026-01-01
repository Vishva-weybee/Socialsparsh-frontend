import {
  WHATSAPP_GET_ALL_CONTACT_REQUEST,
  WHATSAPP_GET_ALL_CONTACT_SUCCESS,
  WHATSAPP_GET_ALL_CONTACT_FAIL,
  WHATSAPP_GET_CONTACT_MESSAGES_REQUEST,
  WHATSAPP_GET_CONTACT_MESSAGES_SUCCESS,
  WHATSAPP_GET_CONTACT_MESSAGES_FAIL,
} from "../actionTypes";

interface WhatsAppContactState {
  loading: boolean;
  data: any | null;
  error: any | null;
}

const initialState: WhatsAppContactState = {
  loading: false,
  data: null,
  error: null,
};

const whatsappContactReducer = (state = initialState, action: any): WhatsAppContactState => {
  switch (action.type) {
    case WHATSAPP_GET_ALL_CONTACT_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GET_ALL_CONTACT_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_ALL_CONTACT_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};

export const whatsappContactMessagesReducer = (state = initialState, action: any): WhatsAppContactState => {
  switch (action.type) {
    case WHATSAPP_GET_CONTACT_MESSAGES_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GET_CONTACT_MESSAGES_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_CONTACT_MESSAGES_FAIL:
      return { ...state, loading: false, error: action.error, data: null };
    default:
      return state;
  }
};

export default whatsappContactReducer;
