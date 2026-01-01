import { WHATSAPP_TEMPLATE_LIST_FAILURE, WHATSAPP_TEMPLATE_LIST_REQUEST, WHATSAPP_TEMPLATE_LIST_SUCCESS } from "../actionTypes";


interface TemplateState {
  loading: boolean;
  data: any;
  error: string | null;
}

const initialState: TemplateState = {
  loading: false,
  data: null,
  error: null,
};

export default function whatsappTemplateListReducer(state = initialState, action: any): TemplateState {
  switch (action.type) {
      case WHATSAPP_TEMPLATE_LIST_REQUEST:
        return { ...state, loading: true, error: null, data: null };
      case WHATSAPP_TEMPLATE_LIST_SUCCESS:
        return { ...state, loading: false, data: action.payload };
      case WHATSAPP_TEMPLATE_LIST_FAILURE:
        return { ...state, loading: false, error: action.payload, data: null };
      default:
        return state;
    }
};