import { WHATSAPP_GROUP_CREATE_FAIL, WHATSAPP_GROUP_CREATE_REQUEST, WHATSAPP_GROUP_CREATE_SUCCESS } from "../actionTypes";

interface WhatsAppGroupState {
  loading: boolean;
  data: any | null;
  error: any | null;
}

const initialState: WhatsAppGroupState = {
  loading: false,
  data: null,
  error: null,
};

 const whatsappGroupCreateReducer = (state = initialState, action: any): WhatsAppGroupState => {
  switch (action.type) {
    case WHATSAPP_GROUP_CREATE_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GROUP_CREATE_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GROUP_CREATE_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappGroupCreateReducer;