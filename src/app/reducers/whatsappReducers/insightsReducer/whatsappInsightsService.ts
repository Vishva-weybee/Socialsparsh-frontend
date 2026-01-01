import { WHATSAPP_INSIGHTS } from "@src/app/helpers/config";
import axios from "axios";

export const getWhatsAppInsightsService = async () => {
  const response: any = await axios.get(
    `${WHATSAPP_INSIGHTS}/statistics`
  );
  return response;
};

