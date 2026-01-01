import {
  WHATSAPP_GET_ALL_GROUP_REQUEST,
  WHATSAPP_GET_ALL_GROUP_SUCCESS,
  WHATSAPP_GET_ALL_GROUP_FAIL,
} from "../actionTypes";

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

const whatsappGroupReducer = (state = initialState, action: any): WhatsAppGroupState => {
  switch (action.type) {
    case WHATSAPP_GET_ALL_GROUP_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GET_ALL_GROUP_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_ALL_GROUP_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};



export default whatsappGroupReducer;
