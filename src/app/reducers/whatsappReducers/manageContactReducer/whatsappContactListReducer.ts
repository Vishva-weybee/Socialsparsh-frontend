import { WHATSAPP_GET_ALL_CONTACT_LIST_FAIL, WHATSAPP_GET_ALL_CONTACT_LIST_REQUEST, WHATSAPP_GET_ALL_CONTACT_LIST_SUCCESS } from "../actionTypes";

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

 const whatsappContactListReducer = (state = initialState, action: any): WhatsAppContactState => {
  switch (action.type) {
    case WHATSAPP_GET_ALL_CONTACT_LIST_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GET_ALL_CONTACT_LIST_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_ALL_CONTACT_LIST_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappContactListReducer;