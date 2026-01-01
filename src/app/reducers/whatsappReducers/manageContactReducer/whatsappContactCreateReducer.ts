import { WHATSAPP_CONTACT_CREATE_FAIL, WHATSAPP_CONTACT_CREATE_REQUEST, WHATSAPP_CONTACT_CREATE_SUCCESS } from "../actionTypes";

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

 const whatsappContactCreateReducer = (state = initialState, action: any): WhatsAppContactState => {
  switch (action.type) {
    case WHATSAPP_CONTACT_CREATE_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_CONTACT_CREATE_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_CONTACT_CREATE_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappContactCreateReducer;