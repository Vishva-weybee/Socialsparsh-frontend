import { WHATSAPP_CAMPAIGN_CREATE_FAIL, WHATSAPP_CAMPAIGN_CREATE_REQUEST, WHATSAPP_CAMPAIGN_CREATE_SUCCESS } from "../actionTypes";


interface WhatsAppCampaignState {
  loading: boolean;
  data: any | null;
  error: any | null;
}

const initialState: WhatsAppCampaignState = {
  loading: false,
  data: null,
  error: null,
};

const whatsappCampaignCreateReducer = (state = initialState, action: any): WhatsAppCampaignState => {
  switch (action.type) {
    case WHATSAPP_CAMPAIGN_CREATE_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_CAMPAIGN_CREATE_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_CAMPAIGN_CREATE_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappCampaignCreateReducer;