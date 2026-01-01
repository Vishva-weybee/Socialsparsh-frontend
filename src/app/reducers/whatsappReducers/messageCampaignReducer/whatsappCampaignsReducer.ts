import { WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_FAIL, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_REQUEST, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_SUCCESS, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_FAIL, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_REQUEST, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_SUCCESS } from "../actionTypes";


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

const whatsappCampaignsReducer = (state = initialState, action: any): WhatsAppCampaignState => {
  switch (action.type) {
    case WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_REQUEST:
    case WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_REQUEST:
      return { ...state, loading: true, error: null };
    case WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_SUCCESS:
    case WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };
    case WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_FAIL:
    case WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_FAIL:
      return { ...state, loading: false, error: action.error , data: null };
    default:
      return state;
  }
};
export default whatsappCampaignsReducer;