import {
  GET_WHATSAPP_INSIGHTS_REQUEST,
  GET_WHATSAPP_INSIGHTS_SUCCESS,
  GET_WHATSAPP_INSIGHTS_FAILURE,
} from "./whatsappInsightsAction";

export interface WhatsAppInsightsState {
  loading: boolean;
  data: {
    templates: number;
    groups: number;
    contacts: number;
    campaigns: number;
  } | null;
  error: string | null;
}

const initialState: WhatsAppInsightsState = {
  loading: false,
  data: null,
  error: null,
};

export const whatsappInsightsReducer = (
  state = initialState,
  action: any
): WhatsAppInsightsState => {
  switch (action.type) {
    case GET_WHATSAPP_INSIGHTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case GET_WHATSAPP_INSIGHTS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: null,
      };
    case GET_WHATSAPP_INSIGHTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

