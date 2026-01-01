import { WHATSAPP_GET_ALL_GROUP_LIST_FAIL, WHATSAPP_GET_ALL_GROUP_LIST_REQUEST, WHATSAPP_GET_ALL_GROUP_LIST_SUCCESS } from "../actionTypes";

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

 const whatsappGroupListReducer = (state = initialState, action: any): WhatsAppGroupState => {
  switch (action.type) {
    case WHATSAPP_GET_ALL_GROUP_LIST_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GET_ALL_GROUP_LIST_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_ALL_GROUP_LIST_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappGroupListReducer;