import whatsappAccountReducer from "./manageAccountReducer/whatsappAccountReducer";
import whatsappContactCreateReducer from "./manageContactReducer/whatsappContactCreateReducer";
import whatsappContactListReducer from "./manageContactReducer/whatsappContactListReducer";
import whatsappContactReducer, { whatsappContactMessagesReducer } from "./manageContactReducer/whatsppContactReducer";
import whatsappGroupCreateReducer from "./manageGroupReducer/whatsappGroupCreateReducer";
import whatsappGroupListReducer from "./manageGroupReducer/whatsappGroupListReducer";
import whatsappGroupReducer from "./manageGroupReducer/whatsappGroupReducer";
import whatsAppTemplateReducer from "./messageTemplateReducer/messageTemplateReducer";
import whatsappContactByIdReducer from "./manageContactReducer/whatsappContactByIdReducer";
import whatsappGroupByIdReducer from "./manageGroupReducer/whatsappGroupByIdReducer";
import whatsappTemplateListReducer from "./messageTemplateReducer/whatsappTemplateListReducer";
import whatsappCampaignCreateReducer from "./messageCampaignReducer/whatsappCampaignCreateReducer";
import whatsappCampaignsReducer from "./messageCampaignReducer/whatsappCampaignsReducer";
import messageTemplateSyncReducer from "./messageTemplateReducer/messageTemplateSyncReducer";
import whatsappContactImportReducer from "./manageContactReducer/whatsappContactImportReducer";
import { whatsappInsightsReducer } from "./insightsReducer/whatsappInsightsReducer";


export default {
    whatsappAccountReducer,
    whatsAppTemplateReducer,
    messageTemplateSyncReducer,
    whatsappGroupReducer,
    whatsappGroupListReducer,
    whatsappGroupCreateReducer,
    whatsappContactCreateReducer,
    whatsappContactReducer,
    whatsappContactListReducer,
    whatsappContactByIdReducer,
    whatsappGroupByIdReducer,
    whatsappTemplateListReducer,
    whatsappCampaignCreateReducer,
    whatsappCampaignsReducer,
    whatsappContactImportReducer,
    whatsappInsightsReducer,
    whatsappContactMessagesReducer
};