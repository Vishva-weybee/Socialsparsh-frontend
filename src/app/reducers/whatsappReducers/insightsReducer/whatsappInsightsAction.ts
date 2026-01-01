import { getWhatsAppInsightsService } from "./whatsappInsightsService";

export const GET_WHATSAPP_INSIGHTS_REQUEST = "GET_WHATSAPP_INSIGHTS_REQUEST";
export const GET_WHATSAPP_INSIGHTS_SUCCESS = "GET_WHATSAPP_INSIGHTS_SUCCESS";
export const GET_WHATSAPP_INSIGHTS_FAILURE = "GET_WHATSAPP_INSIGHTS_FAILURE";

export const getWhatsAppInsightsAction = (callback?: Function) => {
  return async (dispatch: any) => {
    try {
      dispatch({ type: GET_WHATSAPP_INSIGHTS_REQUEST });
      const response = await getWhatsAppInsightsService();
      
      if (response?.data?.success) {
        dispatch({
          type: GET_WHATSAPP_INSIGHTS_SUCCESS,
          payload: response.data.data,
        });
        if (callback) callback(null, response.data.data);
      } else {
        dispatch({
          type: GET_WHATSAPP_INSIGHTS_FAILURE,
          payload: response?.data?.message || "Failed to fetch insights",
        });
        if (callback) callback(response?.data?.message || "Failed to fetch insights");
      }
    } catch (error: any) {
      dispatch({
        type: GET_WHATSAPP_INSIGHTS_FAILURE,
        payload: error?.response?.data?.message || error.message || "Network error",
      });
      if (callback) callback(error);
    }
  };
};

