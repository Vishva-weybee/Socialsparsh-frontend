import { WHATSAPP_GET_CONTACT_BY_ID_REQUEST, WHATSAPP_GET_CONTACT_BY_ID_SUCCESS, WHATSAPP_GET_CONTACT_BY_ID_FAIL } from '../actionTypes';

const initialState = {
  loading: false,
  data: null,
  error: null,
};

const whatsappContactByIdReducer = (state = initialState, action : any) => {
  switch (action.type) {
    case WHATSAPP_GET_CONTACT_BY_ID_REQUEST:
      return { ...state, loading: true, error: null , data: null };
    case WHATSAPP_GET_CONTACT_BY_ID_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_CONTACT_BY_ID_FAIL:
      return { ...state, loading: false, error: action.error, data: null };
    default:
      return state;
  }
};

export default whatsappContactByIdReducer;
