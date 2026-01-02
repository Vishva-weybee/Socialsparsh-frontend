//import from env

//import Base Url
export const BASE_URL = import.meta.env.VITE_REACT_APP_BASE_URL; // https://domain.in/

export const S3_URL = import.meta.env.VITE_REACT_APP_S3_URL_WEB; // https://domain.in/

export const AUTH_BASE_URL = BASE_URL + "Account"; // https://domain.in/Account
export const ADMIN_API_URL = BASE_URL + "Administrator"; // https://domain.in/Administrator
export const SOCIAL_API_URL = BASE_URL + "POST"; // https://domain.in/POST
export const NFC_API_URL = BASE_URL + "NFC";
export const SOCIAL_API_URL_SOCIAL_CHANNELS = BASE_URL + "POSTSocial"; // https://domain.in/POSTSocial
export const AI_URL = BASE_URL + "AI";
export const CARD_API_URL = BASE_URL + "CARD";
export const CARD_VISITOR_URL = CARD_API_URL + "Visitor/GetVisitorsByCardId";
export const BOT_API_URL = BASE_URL;
export const CMS_API_URL = BASE_URL + "WEB";
export const CAMPAIGN_API_URL = BASE_URL + "CAMP";
export const CAMPAIGN_VISITOR_API_URL =
  BASE_URL + "CAMP" + "Visitor/GetVisitorsByCampaignId";
export const CMS_API_URL_PRODUCT = BASE_URL + "WEB";
export const CMS_USER_IMG = `${BASE_URL}api/File`;
export const CMS_USER_IMAGES = `${BASE_URL}api/File/SaveMultipleImagesInfo`;
export const CMS_USER_PRESIGNEDURL = `${BASE_URL}api/File/preSignedURL`;
export const SUBSCRIPTION_PLAN = BASE_URL + "SubscriptionPlan";
export const PAYMENT_METHOD = BASE_URL + "PaymentMethod";
export const NOTIFICATION_SETTINGS = BASE_URL + "WhatsAppNotfication";
export const GET_NOTIFICATION_SETTINGS =
  NOTIFICATION_SETTINGS + "/MyNotifications";
// -----  auth url -----

export const LOGIN_API_URL = `${AUTH_BASE_URL}/Login`;
// export const SIGNUP_API_URL = `${AUTH_BASE_URL}/Signup`;
export const LOGIN_DETAILS = `${AUTH_BASE_URL}/Me`;
export const COUNTRY_CODES = `${AUTH_BASE_URL}/Countries`;

// export const PROFILE_GET_DETAILS = `${AUTH_BASE_URL}/GetDetails`;
// export const PROFILE_UPDATE_DETAILS = `${AUTH_BASE_URL}/UpdateDetails`;

// ---- Subscription plan ----

export const ALL_SUBSCRIPTION_PLAN = `${SUBSCRIPTION_PLAN}/GetAllSubscriptionPlans`;
export const ADD_SUBSCRIPTION_PLAN = `${BASE_URL}UserSubscriptionPlan`;
export const GET_SUBSCRIPTION_INVOICE = `${BASE_URL}UserSubscriptionPlan/{userPlanId}/Invoice
`;
export const UPDATE_RENEWAL_REMINDER = `${BASE_URL}UserSubscriptionPlan/UpdateRenewalReminder/`;
export const UPDATE_PAYMENT_REMINDER = `${BASE_URL}UserSubscriptionPlan/UpdatePaymentReminder/`;

export const DELETE_SUBSCRIPTION_PLAN = `${BASE_URL}UserSubscriptionPlan`;
export const CANCEL_SUBSCRIPTION_PLAN = `${BASE_URL}UserSubscriptionPlan/cancel`;
export const GET_USER_SUBSCRIPTION_PLAN = `${BASE_URL}UserSubscriptionPlan`;
export const ACTIVE_SUBSCRIPTION_PLAN = `${SUBSCRIPTION_PLAN}/GetActiveSubscriptions`;
export const RENEW_SUBSCRIPTION_PLAN = `${BASE_URL}UserSubscriptionPlan/RenewSubscriptionPlan`;

// ---- Delete User ----
export const DELETE_USER = `${AUTH_BASE_URL}/DeleteAccount`;
export const VERFIY_PASSOWRD = `${AUTH_BASE_URL}/VerifyPassword`;

// ---- Payment Method ----

export const ALL_PAYMENT_METHOD = `${PAYMENT_METHOD}/GetAllPaymentMethod`;

// ---- Image Processing ----

export const SOCIAL_TAG_API_ENDPOINT = `${SOCIAL_API_URL}/Tag`;
export const SOCIAL_ALL_TAG_API_ENDPOINT = `${SOCIAL_API_URL}/Tag/Active`;

export const SOCIAL_CATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/Category`;
export const SOCIAL_SUB_CATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/SubCategory`;
export const SOCIAL_ALL_CATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/Category/Active`;
export const SOCIAL_GLOBAL_ACTIVE_CATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/Category/GlobalActive`;
export const SOCIAL_ALL_SUB_CATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/SubCategory/Active`;
export const SOCIAL_SELECTED_SUB_CATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/SubCategory/MultipleCategoryWiseSubCategories`;

export const SOCIAL_ALL_LANGUAGE_API_ENDPOINT = `${SOCIAL_API_URL}/Language/GetAllLanguages`;
export const SOCIAL_ALL_COLOURS_API_ENDPOINT = `${SOCIAL_API_URL}/BackgroundColor`;
export const SOCIAL_FONT_API_ENDPOINT = `${SOCIAL_API_URL}/FontFamily`;
export const NFC_FONT_API_ENDPOINT = `${NFC_API_URL}/FontFamily`;

export const SOCIAL_TEMPLATE_API_ENDPOINT = `${SOCIAL_API_URL}/Template`;
export const SOCIAL_TEMPLATE_CAPTION_ENDPOINT = `${SOCIAL_API_URL}/Caption`;
export const SOCIAL_TEMPLATE_FIELD_API_ENDPOINT = `${SOCIAL_API_URL}/BrandField`;
export const SOCIAL_TEMPLATE_FIELD_TYPE_API_ENDPOINT = `${SOCIAL_API_URL}/TemplateFieldType`;
export const SOCIAL_TEMPALTE_DETAILS = `${SOCIAL_API_URL}/Template/`;
export const SOCIAL_MULTIPLE_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT = `${SOCIAL_API_URL}/Category/MultipleCategoryWiseTemplateList?CategoryNames=`;
export const SOCIAL_MULTIPLE_SUB_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT = `${SOCIAL_API_URL}/SubCategory/SubCategoryWiseTemplateList`;

export const SOCIAL_FRAME_LAYOUT_API_ENDPOINT = `${SOCIAL_API_URL}/Frame`;
export const SOCIAL_NFC_FRAME_LAYOUT_API_ENDPOINT = `${NFC_API_URL}/Frame`;
export const SOCIAL_FRAME_LAYOUT_POST_ENDPOINT = `${SOCIAL_API_URL}/FrameLayout`;
export const NFC_FRAME_LAYOUT_POST_ENDPOINT = `${NFC_API_URL}/FrameLayout`;
export const SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT = `${SOCIAL_API_URL}/FrameLayout`;
export const SOCIAL_SET_DEFAULT_FRAME = `${SOCIAL_API_URL}/FrameLayout/SetDefaultFrame`;
export const SOCIAL_ASSIGN_FRAME = `${SOCIAL_API_URL}/AssignFrame`;
export const SOCIAL_ASSIGN_USER_FRAME = `${SOCIAL_API_URL}/AssignUserFrame`;
export const NFC_DOWNLOAD_FRAME = `${SOCIAL_NFC_FRAME_LAYOUT_API_ENDPOINT}/AssignFrameDownload`;

export const SOCIAL_DOWNLOAD_FRAME_ALL_LAYOUT_API_ENDPOINT = `${SOCIAL_API_URL}/FrameLayout/DownloadFrame`;
export const DELETE_FRAME_LAYOUT = `${SOCIAL_API_URL}/FrameLayout/DeleteUserFrame`;
export const SOCIAL_SET_FRAME_TO_USER = `${SOCIAL_API_URL}/FrameWiseAccess`;
export const SOCIAL_GET_MORE_FRAME = `${SOCIAL_API_URL}/Frame/MoreFrame`;

export const SOCIAL_GET_ALL_FRAMES_PAGINATION = `${SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT}/GetFrames`;

// export const SOCIAL_BRAND_INFORMATION_DATA_API_ENDPOINT = `${SOCIAL_API_URL}/UserMetaData/SaveUserMetaData`;
export const SOCIAL_BRAND_INFORMATION_API_ENDPOINT = `${SOCIAL_API_URL}/UserMetaData`;
export const SOCIAL_BRAND_INFORMATION_DATA_API_ENDPOINT = `${SOCIAL_API_URL}/BrandInformation/Save`;
export const SOCIAL_GET_BRAND_INFORMATION_API_ENDPOINT = `${SOCIAL_API_URL}/BrandInformation`;
// export const SOCIAL_GET_BRAND_INFORMATION_API_ENDPOINT = `${SOCIAL_API_URL}/UserMetaData/GetUserMetaData`;

export const SOCIAL_DOWNLOAD_TEMPLATE_API_ENDPOINT = `${SOCIAL_API_URL}/TemplateDownload`;

export const SOCIAL_CATEGORY_WISE_SUBCATEGORY_API_ENDPOINT = `${SOCIAL_API_URL}/SubCategory/CategoryWiseSubCategory/`;
export const SOCIAL_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT = `${SOCIAL_API_URL}/Category/CategoryWiseTemplateList`;
// export const SOCIAL_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT = `https://api.socialsparsh.weybee.in/POST/Category/CategoryWiseTemplateList`;

export const SOCIAL_CONNECTED_ACCOUNT_LIST = `${BASE_URL}POSTSocial/SocialAccountList`;
export const DELETE_SOCIAL_ACCOUNT = `${BASE_URL}POSTSocial/RemoveConnectedAccount`;
export const SOCIAL_POSTS_LIST = `${BASE_URL}POSTSocial/GetAllPosts`;
export const SOCIAL_POSTS_BY_ID = `${BASE_URL}POSTSocial/GetPostsById`;
export const SOCIAL_POST_TO_CHANNELS = `${BASE_URL}POSTSocial/post_to_social_channels`;
export const BRAND_INFO = `${BASE_URL}General/BrandInformation`;
export const BRAND_BILLING_INFO = `${BASE_URL}General/BrandInformation/BillingDetail`;

export const DELETE_SOCIAL_POST = `${BASE_URL}POSTSocial/RemovePost`;

//POST social API

export const SOCIAL_POST_TO_SOCIAL_CHANNEL = `${SOCIAL_API_URL_SOCIAL_CHANNELS}/post_to_social_channels`;
export const SOCIAL_GET_CHANNEL_CONTENT = `${SOCIAL_API_URL_SOCIAL_CHANNELS}/FacebookPageList`;
export const SOCIAL_SCHEDULE_TO_SOCIAL_CHANNEL = `${SOCIAL_API_URL_SOCIAL_CHANNELS}/SchedulePost`;
export const PROFILE_LINK_GOOGLE = `${SOCIAL_API_URL_SOCIAL_CHANNELS}/ConnectGoogle`;
export const PROFILE_LINK_YOUTUBE = `${SOCIAL_API_URL_SOCIAL_CHANNELS}/ConnectYouTube`;
// ---- CMS ----

// export const CMS_TEMPLATES = `${CMS_API_URL}Template/`;
export const CMS_TEMPLATE_FIELDS = `${CMS_API_URL}Template/`;
export const CMS_VIEW_TEMPLATE = `${CMS_API_URL}Template/`;

export const CMS_PREVIEW_TEMPLATE = `${CMS_API_URL}Template/`;
export const CMS_DOWNLOAD_TEMPLATE = `${CMS_API_URL}Template/`;
export const CMS_GENERAL_SETTINGS_API_ENDPOINT = `${CMS_API_URL}Template/GetGeneralSettings`;
export const CMS_GENERAL_SETTINGS_COLOR_AND_FONTS_API_ENDPOINT = `${CMS_API_URL}Template/GetColorsAndFonts`;
export const CMS_SAVE_GENERAL_SETTINGS_API_ENDPOINT = `${CMS_API_URL}Template/SaveGeneralSettings`;

// CMS PRODUCTS

export const CMS_PRODUCTCATEGORY = `${CMS_API_URL_PRODUCT}ProductCategory`;
// On boarding
export const BUSNIESS_CAT = `${CMS_API_URL_PRODUCT}/UserCategory`;
export const UPDATE_USER_CATEGORY_SEQUENCE = `${CMS_API_URL_PRODUCT}/UserCategory/UpdateSequence`;
export const GET_BUSINESS_CAT = `${CMS_API_URL_PRODUCT}ProductCategory/GetAllCategories`;
export const GET_LOCATION = `${BASE_URL}api/GeneralSettings/Location`;
export const ADD_LOCATION = `${BASE_URL}api/GeneralSettings/UserBussinessArea`;
export const USER_LOCATION = `${BASE_URL}api/GeneralSettings/UserBussinessArea`;

// Website Form
export const CMS_SAVE_DETAILS = `${CMS_API_URL_PRODUCT}/Detail`;
export const CMS_GET_DETAILS = `${CMS_API_URL_PRODUCT}/Detail`;
export const CMS_TESTIMONIALS = `${CMS_API_URL_PRODUCT}/Testimonial`;
export const CMS_TEAM = `${CMS_API_URL_PRODUCT}/Team`;
export const CMS_GALLERY = `${CMS_API_URL_PRODUCT}/Gallery`;
export const CMS_SLIDER = `${CMS_API_URL_PRODUCT}/Slider`;
export const CMS_COUNTER = `${CMS_API_URL_PRODUCT}/Counter`;
export const CMS_CUSTOM_PAGES = `${CMS_API_URL_PRODUCT}/CustomPage`;
export const CMS_FOOTER_LINK_TEXT = `${CMS_API_URL_PRODUCT}/FooterTextLink`;
export const CMS_PAGES_AND_LINK = `${CMS_API_URL_PRODUCT}/WEBMenuAndLinks`;
export const CMS_PRODUCT_BY_CAT_ID = `${CMS_API_URL_PRODUCT}/UserProduct/CategoryId`;
export const CMS_PRODUCT = `${CMS_API_URL_PRODUCT}/UserProduct`;
export const CMS_IMAGE_SLIDER = `${CMS_API_URL_PRODUCT}/ImageSlider`;

export const CMS_TEMPLATES = `${CMS_API_URL_PRODUCT}/detailTemplate`;
export const CMS_PREVIEW = `${CMS_API_URL_PRODUCT}/Preview`;
export const CMS_YOUR_DOMAIN = `${CMS_API_URL_PRODUCT}/DomainDetail`;
export const CMS_PUBLISH_SITE = `${CMS_API_URL_PRODUCT}/Host`;
export const CMS_VALIDATE_CNAME = `${CMS_API_URL_PRODUCT}/Preview/DeployCertificate`;
export const CMS_SUBSCRIBERS = `${CMS_API_URL_PRODUCT}/NewsletterSubscriber`;
export const CMS_FORM_RESPONSE = `${CMS_API_URL_PRODUCT}/ContactUs`;
export const CMS_ADD_TEMPLATE = `${CMS_API_URL_PRODUCT}/detailTemplate/AddTemplate`;
export const CMS_UPDATE_TEMPLATE = `${CMS_API_URL_PRODUCT}/detailTemplate/UpdateTemplate`;
export const CMS_WEB_FONTS = `${CMS_API_URL_PRODUCT}/ColorFont`;

export const CMS_SUBSCRIBERS_EXPORT = `${CMS_API_URL_PRODUCT}/ExportSubscriber`;
export const CMS_CONTACT_EXPORT = `${CMS_API_URL_PRODUCT}/ExportContact`;

export const CMS_HEADER_LINKS = `${CMS_API_URL}/WEBMenuAndLinks/Links`;

// Latest Updates
export const CMS_POST_UPDATES = `${SOCIAL_API_URL_SOCIAL_CHANNELS}/ShareUpdate`;

// ProductCategory
export const CMS_PRODUCTCATEGORY_ALL = `${CMS_PRODUCTCATEGORY}/GetAllCategories`;
export const CMS_PRODUCTCATEGORY_BY_ID = `${CMS_PRODUCTCATEGORY}/GetCategoryById`;
export const CMS_ADD_PRODUCTCATEGORY = `${CMS_PRODUCTCATEGORY}/AddCategory`;
export const CMS_UPDATE_PRODUCTCATEGORY = `${CMS_PRODUCTCATEGORY}/UpdateCategory`;
export const CMS_DELETE_PRODUCTCATEGORY = `${CMS_PRODUCTCATEGORY}/DeleteCategory?id=`;

// Products Only
export const CMS_PRODUCTS = `${CMS_API_URL_PRODUCT}Products`;
export const CMS_ALL_PRODUCTS_BY_CAT = `${CMS_PRODUCTS}/GetAllProductsByCategory?categoryId=`;
export const CMS_PRODUCT_BY_ID = `${CMS_PRODUCTS}/GetProductById?id=`;
export const CMS_PRODUCT_ADD = `${CMS_PRODUCTS}/AddProduct`;
export const CMS_PRODUCT_UPDATE = `${CMS_PRODUCTS}/UpdateProduct`;
export const CMS_PRODUCT_DELETE = `${CMS_PRODUCTS}/DeleteProduct?id=`;

//ProductFields
export const CMS_PRODUCT_FIELDS = `${CMS_API_URL_PRODUCT}ProductField`;
export const CMS_PRODUCT_ALL_FIELDS = `${CMS_PRODUCT_FIELDS}/GetAllProductFields`;

// ---- Bot ----

// BOTComponent

export const BOT_COMPONENT = `${BOT_API_URL}BOTComponent`;
export const BOT_GET_ALL_CHAT_COMPONENT = `${BOT_COMPONENT}/GetAllComponentTypes`;

// BOTConfiguration

export const BOT_CONFIGURE = `${BOT_API_URL}BOTConfiguration`;
export const BOT_GET_FLOW = `${BOT_CONFIGURE}/GetFlow`;
export const BOT_POST_CHAT_FLOW = `${BOT_CONFIGURE}/EditFlow`;
export const BOT_GET_BOT_DETAIL = `${BOT_CONFIGURE}/GetBotById`;

// BOTChat

export const BOT_CHAT = `${BOT_API_URL}BOTChat`;
export const BOT_CREATE_NEW_BOT = `${BOT_CHAT}/CreateBot`;
export const BOT_DELETE_BOT = `${BOT_CHAT}/DeleteBot?BotId=`;
export const BOT_GET_ALL_BOT_BY_USER = `${BOT_CHAT}/GetBotList`;
export const BOT_SAVE_CONVERSATION = `${BOT_CHAT}/SaveUserReply`;
export const GET_BOT_DETAILS_FOR_CREATE_BOT = `${BOT_CHAT}/GetBot`;
export const BOT_COPY_TO_NEW = `${BOT_CHAT}/CopyBot`;
export const BOT_GET_NAME = `${BOT_CHAT}/GetBotName`;
export const BOT_DEPLOY_ON_WEB = `${BOT_CHAT}/DeployBotOnWeb`;

// BOTAnalytics

export const BOT_ANALYTICS = `${BOT_API_URL}BOTAnalytics`;
export const BOT_GET_VISITOR_BY_BOT = `${BOT_ANALYTICS}/GetVisitorsByBot`; //GetLeadsByBot
export const BOT_GET_VISITOR_BY_USER = `${BOT_ANALYTICS}/GetLeadsByUser`;
export const BOT_GET_LEAD_MESSAGE_BY_BOT = `${BOT_ANALYTICS}/GetLeadResponse?botId=`;
export const BOT_VISITOR_CONVO = `${BOT_ANALYTICS}/GetUserInteraction`;
export const BOT_GET_USER_INTERACTION_BY_PHONE = `${BOT_ANALYTICS}/GetUserInteractionByPhone`;
export const BOT_HAS_CONVERSATION_HISTORY = `${BOT_ANALYTICS}/HasConversationHistory`;
export const BOT_DELETE_VISITOR_BY_BOT = `${BOT_ANALYTICS}/DeleteVisitorByBotId/`;

export const EXPORT_BOT_LIST = `${BOT_ANALYTICS}/ExportBotVisitorToExcel`;
export const EXPORT_BOT_ALL_USER_LIST = `${BOT_ANALYTICS}/ExportAllBotVisitorToExcel`;

//Card

export const CARD_API_ENDPOINT = `${CARD_API_URL}`;
export const COPY_CARD_API_ENDPOINT = `${CARD_API_URL}/CopyCard`;
export const CARD_PDF_API_ENDPOINT = `${CARD_API_URL}/CardPdf`;

// BOT Upload Images & Files
// https://localhost:44304/BOTImageOrFile/UpdateImageOrFile

export const BOT_IMAGE_FILE = `${BOT_API_URL}BOTImageOrFile`;
export const BOT_UPLOAD_IMAGE_FILE = `${BOT_IMAGE_FILE}/UpdateImageOrFile`;
export const BOT_DELETE_IMAGE_FILE = `${BOT_IMAGE_FILE}/DeleteImageOrFile`;

export const REGISTER_BOT_TO_WHATSAPP = `${BOT_CHAT}/WABAForBot`;
export const GET_REGISTER_BOT_TO_WHATSAPP = `${BOT_CHAT}/WABAForBot`;
export const DELETE_REGISTER_BOT_TO_WHATSAPP = `${BOT_CHAT}/DeleteWABAForBot`;
// Admin Chat API Routes
export const GET_CHAT_USER = `${ADMIN_API_URL}/GetWhatsappLog`;
export const GET_CHAT_USER_BY_ID = `${ADMIN_API_URL}/UserWhatsappLog/`;
export const GET_PAYMENT_REMINDER_CHAT_USER = `${ADMIN_API_URL}/UserPaymentReminderWhatsappLog/`;
export const GET_AI_LOGS = `${ADMIN_API_URL}/AILogs`;

export const GET_SUBSCRIPTION_PLAN = `${BASE_URL}SubscriptionPlan`;
export const SEQUENCE_SUBSCRIPTION_PLAN = `${BASE_URL}SubscriptionPlan/Sequence`;
// export const GET_SUBSCRIPTION_PLAN_BY_ID = `${ADMIN_API_URL}/Subscriptions`;

export const SEND_CHAT_TO_USER = `${ADMIN_API_URL}/SendWhatsappMessage/`;
// edit user admin side
export const USER_API_ENDPOINT = `${ADMIN_API_URL}/Users`;

export const GET_USER_STATUS = `${ADMIN_API_URL}/GetUserStatus`;
export const VERIFY_USER_STATUS = `${ADMIN_API_URL}/VerifyUserStatus`;

export const GET_BRAND_INFO_BY_ID = `${ADMIN_API_URL}/GetBrandInformationByUserId`;
export const SET_BRAND_INFO_BY_ID = `${ADMIN_API_URL}/SaveBrandInformation`;

export const IMPORT_USERS = `${ADMIN_API_URL}/ImportUsers`;
// export const SET_USER_APP = `${ADMIN_API_URL}/AssignAppToUser`;
export const GET_USER_APP = `${ADMIN_API_URL}/GetAssignedAppsByUser`;

export const MAP_USER_SUB_CATEGORY = `${ADMIN_API_URL}/MapUserSubCategory`;
export const GET_USER_SUB_CATEGORY = `${ADMIN_API_URL}/GetUserSubCategory/`;
export const GET_USER_SOCIALS = `${ADMIN_API_URL}/SocialAccountList/`;
export const GET_MASTER_USER_SUB_CATEGORY = `${ADMIN_API_URL}/Users/SubCategory`;

export const SOCIAL_GET_ALL_USER = `${ADMIN_API_URL}/GetUsersBrandList`;
export const SOCIAL_GET_USERS_DATA_FOR_FRAME = `${ADMIN_API_URL}/GetUsersBrandInformations`;

export const ADMIN_PAYMENT_LOG = `${ADMIN_API_URL}/PaymentLogs`;
export const ADMIN_PAYMENT_LOG_EXPORT = `${ADMIN_API_URL}/PaymentLogs/Export`;
export const ADMIN_PLAN_LOG = `${ADMIN_API_URL}/PlanLogs`;
export const ADMIN_PLAN_LOG_EXPORT = `${ADMIN_API_URL}/PlanLogs/Export`;
export const ADMIN_WEB_LOG = `${ADMIN_API_URL}/WebLogs`;
export const ADMIN_WEB_STATUS_UPDATE = `${CMS_PUBLISH_SITE}/UpdateStatus`;
export const ADMIN_POST_LOG = `${ADMIN_API_URL}/PostLogs`;
export const ADMIN_WEB_UPDATE_LOG = `${ADMIN_API_URL}/UpdatesLogs`;

export const GET_CRON_LOGS = `${ADMIN_API_URL}/CronLogs`;
export const GET_CRON_TYPES = `${ADMIN_API_URL}/CronTypes`;
export const GET_DASHBOARD_STATS = `${ADMIN_API_URL}/DashboardStats`;

export const ADMIN_BOT_LOGS = `${ADMIN_API_URL}/BotLogs`;

export const ADMIN_CARD_LOGS = `${ADMIN_API_URL}/CardLogs`;
export const ADMIN_CAMPAIGN_LOGS = `${ADMIN_API_URL}/CampLogs`;

//----Roles And Permissions
export const GET_ALL_PERMISSIONS = `${ADMIN_API_URL}/Permissions`;
export const ADD_ROLE = `${ADMIN_API_URL}/Addrole`;

// AI URL
export const GENERATE_DATA = AI_URL + "/GenerateData";
export const GENERATE_KEYWORDS = AI_URL + "/GenerateKeywords";
export const GENERATE_BUSINESS_DATA = AI_URL + "/GenerateBusinessData";
export const GENERATE_WEB_UPDATE = AI_URL + "/GenerateWebUpdate";

export const GET_ACTIVE_PLAN = `${BASE_URL}SubscriptionPlan/GetActiveSubscriptions`;
export const GET_PAYMENT_URL = `${BASE_URL}Payment/PaymentLinkForSubscription`;
export const GET_PAYMENT_STATUS = `${BASE_URL}Payment/PaymentLog/`;
export const UPDATE_PAYMENT_LINK_ACCESS_STATUS = `${BASE_URL}Payment/PaymentLinkAccess`;

export const UPDATE_PACKAGE_STATUS = `${GET_SUBSCRIPTION_PLAN}/{id}/UpdateStatus`;

export const WHATSAPP_BUSINESS_ACCOUNT = `${BASE_URL}WhatsAppUser`;
export const WHATSAPP_MESSAGE_TEMPLATE = `${BASE_URL}WhatsAppTemplate`;
export const WHATSAPP_GROUP = `${BASE_URL}ContactGroup`;
export const WHATSAPP_CONTACT = `${BASE_URL}Contact`;
// export const CONTACT_API = `${BASE_URL}/Contact`;
export const WHATSAPP_MESSAGE_CAMPAIGN = `${BASE_URL}WhatsAppCampaign`;
export const WHATSAPP_INSIGHTS = `${BASE_URL}WhatsAppInsights`;
