import exp from "constants";

// Sign in, Sign up
export const SIGN_IN = "sign-in";
export const SIGN_IN_WITH_OTP = "sign-in-with-otp";
export const SIGN_UP = "sign-up";
export const OTP = "otp";
export const HELP_SUPPORT = "help-support";

//Main Screen
export const HOME_PAGE = "/home";
export const PAYMENT_PROCESSING = "/payment/:type";
export const PAYMENT_SUCCESS = "/payment_success";
export const ADMIN_HOME_PAGE = "/admin";
// General Settings and Profile
export const GENERAL_SETTINGS = "general-settings";
export const APP_SETTINGS = "app-settings";
export const MY_PROFILE = "set-password";
export const PROFILE_BUSINESS_DETAILS = "company-details";
export const PROFILE_CONNECTED_ACCOUNTS = "social-accounts";
export const NOTIFICATIONS = "notifications";
export const LOCATION = "business-details";

//Admin
export const USER_AND_ROLES = "user-and-roles";
export const FRAMES_BY_USERID = "user-frames";
export const USER_COMPANY_DETAILS = "company-details";
export const USER_BUSINESS_CAT = "business-category";
export const USER_BUSINESS_DETAILS = "business-details";
export const USER_SOCIAL_ACCOUNT = "social-accounts";
export const USER_FRAMES = "frames";
export const USER_BILLING = "subscriptions";
export const LOG = "log";
export const KNOWN_USER_CHAT_LOG = "known-chat";
export const RENEWAL_REMINDER_LOG = "renewal-reminder";
// export const UNKNOWN_USER_CHAT_LOG = "unknown-chat"; // Commented out - Unknown Chats feature removed

export const MANAGE_POST = "manage/post";
export const MANAGE_WEBSITE = "manage/website";
export const MANAGE_WEB = "manage/web";
export const MANAGE_CARD = "manage/card";
export const MANAGE_BOT = "manage/bot";
export const MANAGE_CAMPAIGN = "manage/campaign";

export const AI_LOGS = "ai-logs";
export const CRON_LOGS = "cron-logs";
export const CRON_JOBS = "cron-jobs";

export const PAYMENT_LOGS = "payment-logs";
export const PLAN_LOGS = "plan-logs";

export const PACKAGE_MASTER = "packages";

export const IMPORT_USERS = "ImportUsers";
// Image Processing paths - start

// New Design
export const SOCIAL_HOME_NEW = "home";

//user
export const USER_LISTING = "users";
export const USER_DETAILS = "users/details";

// Subscription Packages
export const PACKAGE_ADD = `${PACKAGE_MASTER}/add`;

//Category
export const SOCIAL_CATEGORY_LIST = `category`;
export const SOCIAL_PACKAGE_LIST = "packages";
export const SOCIAL_CATEGORY_ADD = `category/add`;
export const SOCIAL_CATEGORY_EDIT = `category/:id/edit`;
//subcategory
export const SOCIAL_SUB_CATEGORY_LIST = `subcategory`;
export const SOCIAL_SUB_CATEGORY_ADD = `subcategory/add`;
export const SOCIAL_SUB_CATEGORY_EDIT = `subcategory/:id/edit`;

//Tag
export const SOCIAL_TAG_LIST = `tag`;
export const SOCIAL_TAG_LIST_NEW = `tag`;
export const SOCIAL_TAG_ADD = `tag/add`;
export const SOCIAL_TAG_EDIT = `tag/:id/edit`;
//Template
export const SOCIAL_TEMPLATE_ADD = `template/add`;
export const SOCIAL_TEMPLATE_EDIT = `template/:id/edit`;
export const SOCIAL_TEMPLATE_LIST = `template`;
export const SOCIAL_TEMPLATE_LIST_NEW = `template`;
export const SOCIAL_FRAME_LIST_NEW = `FrameLayout`;

export const SOCIAL_EDIT_TEMPLATE_LAYOUT = `template/edit-template-layout`;
export const SOCIAL_ADD_TEMPLATE_LAYOUT = `template/edit-template-layout`;
////////////////////////////////////////////////////////////////
export const SOCIAL_ADD_FRAME_TEMP = "template/create-frame";

export const NFC_EDIT_TEMPLATE_LAYOUT = `template/edit-nfc-template-layout`;
export const NFC_ADD_TEMPLATE_LAYOUT = `template/edit-nfc-template-layout`;
////////////////////////////////////////////////////////////////
export const NFC_ADD_FRAME_TEMP = "template/create-nfc-frame";
////////////////////////////////////////////////////////////////

//Template Field
export const SOCIAL_ADD_TEMPLATE_FIELD = `template-field/add-template-field`;
export const SOCIAL_EDIT_TEMPLATE_FIELD = `template-field/edit-template-field`;
export const SOCIAL_TEMPLATE_FIELD_LIST = `template-field`;
export const SOCIAL_TEMPLATE_FIELD_LIST_NEW = `template-field`;
export const SOCIAL_TEMPLATE_UI = `home`;
export const SOCIAL_TEMPLATE_SUB_CATEGORY = ``;

export const SOCIAL_BRAND_INFORMATION_NEW = `brandInformation`;
// Product Service
export const BUSINESS_CAT = "business-category";

export const MY_POSTS_LISTING_NEW = `myposts-listing`;
export const MY_POST_DETAIL_VIEW = `mypost-detailview`;
export const ADD_UPDATE = "add-post-update";
export const ON_BOARDING = "/onboarding";

export const CONNECT_SOCAIL_MEDIA_ACCOUNT_NEW = `connect-social-media-account`;

export const SOCIAL_VIEW_FRAMES = "my-frames";
export const SOCIAL_CREATE_FRAMES = "create-frame";
export const SOCIAL_VIEW_POST = "my-posts";

//Template Frames
export const SOCIAL_TEMPLATE_FRAMES = "frame";
export const NFC_CARD_FRAMES = "NFC-Card-Frame";

// Image Processing paths - end

// Bot paths
export const BOT_EDIT = `edit-bot`;
export const MY_BOT = `my-bots`;
export const NEW_BOT = `create-bot`;
export const LEADS = `analytics`;
export const LEADS1 = `an`;
export const BOT_LEADS = `bot-leads`;
export const USER_LEADS = `user-leads`;
export const INSTALLATION = `deploy`;
export const CONVERSATION = `conversation`;
export const GETTING_STARTED = `getting-started`;
export const BOT_SETTINGS = `settings`;

// CMS
export const CMS_TEMPLATE = ``;
export const CMS_TEMPLATE_FORM = `template-form/`;
export const CMS_MANAGE_CONTENT = `manage-content`;
export const CMS_SELECT_TEMPLATE = `select-template`;
export const CMS_PUBLISH_WEBSITE = `publish-website`;
export const CMS_ANALYTICS = `analytics`;
export const CMS_NEWSLETTER_SUBSCRIBERS = `analytics/newsletter-subscribers`;
export const CMS_CONTACT_FORM_RESPONSE = `analytics/contact-form-responses`;
export const CMS_LATEST_UPDATES = "latest-updates";
export const CMS_LATEST_UPDATES_BY_ID = "latest-updates";
export const CMS_ADD_LATEST_UPDATES = "add-latest-updates";

// CMS Admin
export const CMS_TEMPALTE = `web-template`;
export const CMS_ADD_TEMPLATE = `add-template`;
export const CMS_EDIT_TEMPLATE = `edit-template`;

// Card
export const CARD_LISTING = "my-cards";
export const CREATE_CARD = "create-card";
export const COPY_CARD = "copy-card/";
export const EDIT_CARD = "edit-card/";
export const GET_QR_CODE = "get-qr-code/";
export const CARD_PREVIEW_WITH_LINK = "VCard";

// Campaign
export const CAMPAIGN_LISTING = "my-campaigns";
export const CREATE_CAMPAIGN = "create-campaign";
export const EDIT_CAMPAIGN = "edit-campaign/";
export const CAMPAIGN_VISITORS = "analytics/campaign-visitors";


// whatsapp
export const INSIGHTS = 'insights';
export const MESSAGE_TEMPLATE = 'message-template';
export const ADD_WHATSAPP_TEMPLATE = `${MESSAGE_TEMPLATE}/add`;
export const WHATSAPP_CONTACTS = 'contacts';
export const WHATSAPP_CONTACT_MESSAGES = 'contact-messages';
export const WHATSAPP_GROUP = 'groups';
export const CONNECT_WHATSAPP_BUSINESS = 'connect';
export const WHATSAPP_ACCOUNT = 'account';
export const REGISTER_WHATSAPP_TEMPLATE = 'register-whatsapp-template';
export const WHATSAPP_CAMPAIGN = 'campaigns';
export const WHATSAPP_MESSAGES = 'messages';
export const ADD_WHATSAPP_MESSAGE_CAMPAIGN = `${WHATSAPP_CAMPAIGN}/add`;
export const VIEW_WHATSAPP_MESSAGE_CAMPAIGN = `${WHATSAPP_CAMPAIGN}/view`;
export const WHATSAPP_CAMPAIGN_DETAILS = `${WHATSAPP_CAMPAIGN}/details`;