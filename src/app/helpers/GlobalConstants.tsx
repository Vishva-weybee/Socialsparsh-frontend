import { KTSVG } from "../../_metronic/helpers";
import { BASE_URL } from "./config";

export const SOCIAL_SPARSH = "Social Sparsh";
export const SOCIAL_SPARSH_PHONE = "+91 88 669 669 80";
export const SOCIAL_SPARSH_EMAIL = "connect@socialsparsh.com";
export const SOCIAL_SPARSH_CHILD_SAFETY_EMAIL = "childsafety@socialsparsh.com";

export const IMAGE_PROCESSING = "Post";
export const CHAT_BOT = "Bot";
export const SOCIAL = "Social";
export const WEBSITE_CMS = "Web";
export const VCARD = "Card";
export const CAMPAIGN = "Campaign";
export const WHATSAPP = "WhatsApp";
export const PROFILE = "Profile";
export const SETTINGS = "Settings";
export const AUTOMATION = "Automation";

export const ITEMS_PER_PAGE_BOT = 9;
export const ITEMS_PER_PAGE_CAMPAIGN = 9;
export const ITEMS_PER_PAGE_CARD = 9;
export const ITEMS_PER_PAGE_FRAME = 12;
export const ITEMS_PER_PAGE_POST_UPDATE = 12;
export const ANALYTICS_PER_PAGE = 10;
export const CAMPAIGN_VISITORS_PER_PAGE = 10;
export const CARD_VISITORS_PER_PAGE = 10;

// BTNS
export const BACK = (
  <>
    <KTSVG
      path="/media/icons/duotune/arrows/arr063.svg"
      className="svg-icon-3 me-1"
    />
    <span>Back</span>
  </>
);
export const NEXT = (
  <>
    <span>Next</span>
    <KTSVG
      path="/media/icons/duotune/arrows/arr064.svg"
      className="svg-icon-4 ms-2 me-0"
    />
  </>
);
export const CONTINUE = "Continue";
export const CANCEL = "Cancel";
export const PLEASE_WAIT = (
  <>
    Please wait...
    <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
  </>
);

export const DELETING = (
  <>
    Deleting{" "}
    <span className="spinner-border spinner-border-sm align-middle ms-2" />
  </>
);
export const COPYING = (
  <>
    Copying{" "}
    <span className="spinner-border spinner-border-sm align-middle ms-2" />
  </>
);
export const SUBMIT = "Submit";
export const ADD = (
  <>
    <KTSVG
      path="/media/icons/duotune/arrows/arr075.svg"
      className="svg-icon-2"
    />
    Add
  </>
);

export const ADDING = (
  <>
    Adding
    <span className="spinner-border spinner-border-sm align-middle ms-2" />
  </>
);

export const SAVING = (
  <>
    Saving
    <span className="spinner-border spinner-border-sm align-middle ms-2" />
  </>
);

export const SPINNER = (
  <span className="spinner-border spinner-border-sm align-middle" />
);

export const REPUBLISHING = <span>Republising... {SPINNER} </span>;

export const MAP_URL = "http://maps.google.com/?q=";
export const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=";
export const YOUTUBE_URL = "https://www.youtube.com/";
export const FACEBOOK_URL = "https://www.facebook.com/";
export const INSTGRAM_URL = "https://www.instagram.com/";
export const LINKEDIN_URL = "https://www.linkedin.com/in/";
export const TWITTER_URL = "https://www.twitter.com/";

// FOR GET SAMPLE FILE FOR IMPORT USERS
export const SAMPLE_IMPORT_USERS = `${BASE_URL}IMPORTFILES/ImportUsers.xls`;
export const SAMPLE_USER_CONTACTS = `${BASE_URL}IMPORTFILES/ImportContacts.xls`;

export const BOT_ICON_COLOR =
  "linear-gradient(90deg, rgba(144,188,255,1) 14%, rgba(136,182,255,1) 28%, rgba(126,228,250,1) 68%, rgba(173,241,255,1) 87%)";

export const VALIDATE_ASCII = /^[\x00-\x7F]+$/;
