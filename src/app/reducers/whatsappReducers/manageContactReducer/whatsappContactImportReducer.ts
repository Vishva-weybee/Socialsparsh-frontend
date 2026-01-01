import { WHATSAPP_CONTACT_CREATE_FAIL, WHATSAPP_CONTACT_CREATE_REQUEST, WHATSAPP_CONTACT_CREATE_SUCCESS, WHATSAPP_CONTACT_IMPORT_FAIL, WHATSAPP_CONTACT_IMPORT_REQUEST, WHATSAPP_CONTACT_IMPORT_SUCCESS } from "../actionTypes";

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

const whatsappContactImportReducer = (state = initialState, action: any): WhatsAppContactState => {
  switch (action.type) {
    case WHATSAPP_CONTACT_IMPORT_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_CONTACT_IMPORT_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_CONTACT_IMPORT_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappContactImportReducer;