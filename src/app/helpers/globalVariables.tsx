import { KTSVG } from "../../_metronic/helpers";
import {
  CAMPAIGN,
  CHAT_BOT,
  IMAGE_PROCESSING,
  VCARD,
  WEBSITE_CMS,
  WHATSAPP,
} from "./GlobalConstants";
import {
  CAMPAIGN_LISTING,
  CARD_LISTING,
  CMS_ANALYTICS,
  CMS_LATEST_UPDATES,
  CMS_MANAGE_CONTENT,
  CMS_PUBLISH_WEBSITE,
  CMS_SELECT_TEMPLATE,
  INSIGHTS,
  MESSAGE_TEMPLATE,
  MY_BOT,
  SOCIAL_TEMPLATE_UI,
  SOCIAL_VIEW_FRAMES,
  SOCIAL_VIEW_POST,
  WHATSAPP_CAMPAIGN,
  WHATSAPP_CONTACTS,
} from "./RoutesConstant";
import {
  botRelativePath,
  campaignRelativePath,
  cardRelativePath,
  cmsRelativePath,
  socialRelativePath,
  whatsAppRelativePath,
  contactRelativePath, // Fixed: Added this to the main import block
} from "./relativePath";

export interface appsInfoModel {
  name: string;
  logo: string;
  route: string;
  app: string;
  tabs: Array<Object>;
  id: number;
}

export const appsInfo: appsInfoModel[] = [
  {
    id: 1,
    name: IMAGE_PROCESSING,
    logo: "/media/appIcons/Post.svg",
    route: `${socialRelativePath(SOCIAL_TEMPLATE_UI)}`,
    app: "post",
    tabs: [
      {
        name: "Home",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen001.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/general/gen001.svg",
        path: socialRelativePath(SOCIAL_TEMPLATE_UI),
        activeTab: SOCIAL_TEMPLATE_UI,
      },
      {
        name: "Posts",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen025.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/general/gen025.svg",
        path: `${socialRelativePath(SOCIAL_VIEW_POST)}?PageNumber=1`,
        activeTab: SOCIAL_VIEW_POST,
      },
      {
        name: "Frames",
        icon: (
          <KTSVG
            path="/media/icons/duotune/art/art006.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/art/art006.svg",
        path: `${socialRelativePath(SOCIAL_VIEW_FRAMES)}?PageNumber=1`,
        activeTab: SOCIAL_VIEW_FRAMES,
      },
    ],
  },
  {
    id: 2,
    name: WEBSITE_CMS,
    logo: "/media/appIcons/Web.svg",
    route: `${cmsRelativePath(CMS_SELECT_TEMPLATE)}`,
    app: "web",
    tabs: [
      {
        name: "Analytics",
        icon: (
          <span className="menu-icon">
            <KTSVG
              path="/media/icons/duotune/general/gen019.svg"
              className="svg-icon-2"
            />
          </span>
        ),
        iconPath: "/media/icons/duotune/general/gen019.svg",
        path: cmsRelativePath(CMS_ANALYTICS),
        activeTab: CMS_ANALYTICS,
      },
      {
        name: "Updates",
        icon: (
          <KTSVG
            path="/media/icons/duotune/abstract/abs023.svg"
            className="svg-icon-2"
          />
        ),
        iconPath: "/media/icons/duotune/abstract/abs023.svg",
        path: `${cmsRelativePath(CMS_LATEST_UPDATES)}?PageNumber=1`,
        activeTab: CMS_LATEST_UPDATES,
      },
      {
        name: "Content",
        icon: (
          <span className="menu-icon">
            <i className="fs-3 fas fa-file-pen"></i>
          </span>
        ),
        iconPath: "/media/icons/duotune/files/fil003.svg",
        path: cmsRelativePath(`${CMS_MANAGE_CONTENT}`),
        activeTab: CMS_MANAGE_CONTENT,
      },
      {
        name: "Publish",
        icon: (
          <KTSVG
            path="/media/icons/duotune/maps/map004.svg"
            className="svg-icon-2"
          />
        ),
        iconPath: "/media/icons/duotune/maps/map004.svg",
        path: cmsRelativePath(`${CMS_PUBLISH_WEBSITE}`),
        activeTab: CMS_PUBLISH_WEBSITE,
      },
    ],
  },
  {
    id: 3,
    name: CHAT_BOT,
    logo: "/media/appIcons/Bot.svg",
    route: `${botRelativePath(`${MY_BOT}?PageNumber=1`)}`,
    app: "bot",
    tabs: [
      {
        name: "Home",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen001.svg"
            className="svg-icon-muted svg-icon-1"
          />
        ),
        iconPath: "/media/icons/duotune/general/gen001.svg",
        path: botRelativePath(MY_BOT),
      },
      {
        name: "Analytics",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen019.svg"
            className="svg-icon-muted svg-icon-1"
          />
        ),
        iconPath: "/media/icons/duotune/general/gen019.svg",
        path: botRelativePath(MY_BOT),
      },
      {
        name: "Deploy",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen002.svg"
            className="svg-icon-muted svg-icon-1"
          />
        ),
        iconPath: "/media/icons/duotune/general/gen002.svg",
        path: botRelativePath(MY_BOT),
      },
    ],
  },
  {
    id: 4,
    name: VCARD,
    logo: "/media/appIcons/Card.svg",
    route: `${cardRelativePath(CARD_LISTING)}?PageNumber=1`,
    app: "card",
    tabs: [
      {
        name: "Home",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen001.svg"
            className="svg-icon-muted svg-icon-1"
          />
        ),
        iconPath: "/media/icons/duotune/general/gen001.svg",
        path: cardRelativePath(CARD_LISTING),
      },
    ],
  },
  {
    id: 5,
    name: CAMPAIGN,
    logo: "/media/appIcons/Campaign.svg",
    route: `${campaignRelativePath(CAMPAIGN_LISTING)}?PageNumber=1`,
    app: "campaign",
    tabs: [
      {
        name: "Home",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen001.svg"
            className="svg-icon-muted svg-icon-1"
          />
        ),
        iconPath: "/media/icons/duotune/general/gen001.svg",
        path: campaignRelativePath(CAMPAIGN_LISTING),
      },
    ],
  },
  {
    id: 6,
    name: WHATSAPP,
    logo: "/media/appIcons/WhatsApp.svg",
    route: `${whatsAppRelativePath(INSIGHTS)}`,
    app: "whatsapp",
    tabs: [
      {
        name: "Insights",
        icon: (
          <KTSVG
            path="/media/icons/duotune/graphs/gra006.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/graphs/gra006.svg",
        path: whatsAppRelativePath(INSIGHTS),
        activeTab: INSIGHTS,
      },
      {
        name: "Templates",
        icon: (
          <KTSVG
            path="/media/icons/duotune/layouts/lay001.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/layouts/lay001.svg",
        path: `${whatsAppRelativePath(MESSAGE_TEMPLATE)}`,
        activeTab: MESSAGE_TEMPLATE,
      },
      // {
      //   name: "Contacts",
      //   icon: (
      //     <KTSVG
      //       path="/media/icons/duotune/communication/com005.svg"
      //       className={`svg-icon-1 svg-icon-muted`}
      //     />
      //   ),
      //   iconPath: "/media/icons/duotune/communication/com005.svg",
      //   path: `${whatsAppRelativePath(WHATSAPP_CONTACTS)}`,
      //   activeTab: "contact",
      // },
      {
        name: "Campaigns",
        icon: (
          <KTSVG
            path="/media/icons/duotune/communication/com007.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/communication/com007.svg",
        path: `${whatsAppRelativePath(WHATSAPP_CAMPAIGN)}`,
        activeTab: "/messages",
      },
    ],
  },
  {
    id: 7,
    name: "Contact",
    logo: "/media/appIcons/Automation.svg",
    // route: `${contactRelativePath("dashboard")}`,
    // route: contactRelativePath(""),
    route: "/contact",
    app: "contact",
    tabs: [
      {
        name: "Dashboard",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen001.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/general/gen001.svg",
        path: contactRelativePath("dashboard"),
        activeTab: "dashboard",
      },
      {
        name: "Workflows",
        icon: (
          <KTSVG
            path="/media/icons/duotune/general/gen019.svg"
            className={`svg-icon-1 svg-icon-muted`}
          />
        ),
        iconPath: "/media/icons/duotune/general/gen019.svg",
        path: contactRelativePath("dashboard"),
        activeTab: "workflows",
      },
    ],
  },
  // {
  //   id: 8,
  //   name: "CRM",
  //   logo: "/media/appIcons/Enquiry.svg",
  //   route: "/crm/dashboard",
  //   app: "crm",
  //   tabs: [
  //     { name: "Dashboard", path: "/crm/dashboard", activeTab: "dashboard" },
  //   ],
  // },
  {
    id: 8,
    name: "CRM",
    logo: "/media/appIcons/Enquiry.svg",
    route: "/crm/",
    app: "crm",
    // tabs: [
    //   {
    //     name: "Dashboard",
    //     iconPath: "/media/icons/duotune/general/gen001.svg",
    //     path: "/crm/dashboard",
    //     activeTab: "dashboard",
    //   },
    //   {
    //     name: "Leads",
    //     iconPath: "/media/icons/duotune/communication/com005.svg",
    //     path: "/crm/leads",
    //     activeTab: "leads",
    //   },
    // ],
    tabs: [
      { name: "Insights", path: "/crm/insights", activeTab: "insights" },
      { name: "Inquiry", path: "/crm/inquiry", activeTab: "inquiry" },
      { name: "Follow-up", path: "/crm/follow-up", activeTab: "follow-up" },
      { name: "Invoice", path: "/crm/invoice", activeTab: "invoice" },
    ],
  },
];

export interface postOptionsModel {
  id: number;
  title: string;
  subTitle: string;
  display: string;
}

export const postOptions: postOptionsModel[] = [
  {
    id: 101,
    title: "Post Now",
    subTitle: "Share this right away",
    display: "Post Now",
  },
  {
    id: 102,
    title: "Post at Custom Time",
    subTitle: "Share at a specific time",
    display: "Schedule Post",
  },
  {
    id: 103,
    title: "Post at Best Time",
    subTitle: "Share when your audience is most active",
    display: "Best Time",
  },
];

export const googleLanguage = [
  { value: "af", label: "Afrikaans" },
  { value: "sq", label: "Albanian" },
  { value: "am", label: "Amharic" },
  { value: "ar", label: "Arabic" },
  { value: "hy", label: "Armenian" },
  { value: "as", label: "Assamese" },
  { value: "ay", label: "Aymara" },
  { value: "az", label: "Azerbaijani" },
  { value: "bm", label: "Bambara" },
  { value: "eu", label: "Basque" },
  { value: "be", label: "Belarusian" },
  { value: "bn", label: "Bengali" },
  { value: "bho", label: "Bhojpuri" },
  { value: "bs", label: "Bosnian" },
  { value: "bg", label: "Bulgarian" },
  { value: "ca", label: "Catalan" },
  { value: "ceb", label: "Cebuano" },
  { value: "ny", label: "Chichewa" },
  { value: "zh-CN", label: "Chinese (Simplified)" },
  { value: "zh-TW", label: "Chinese (Traditional)" },
  { value: "co", label: "Corsican" },
  { value: "hr", label: "Croatian" },
  { value: "cs", label: "Czech" },
  { value: "da", label: "Danish" },
  { value: "dv", label: "Dhivehi" },
  { value: "doi", label: "Dogri" },
  { value: "nl", label: "Dutch" },
  { value: "en", label: "English" },
  { value: "eo", label: "Esperanto" },
  { value: "et", label: "Estonian" },
  { value: "ee", label: "Ewe" },
  { value: "tl", label: "Filipino" },
  { value: "fi", label: "Finnish" },
  { value: "fr", label: "French" },
  { value: "fy", label: "Frisian" },
  { value: "gl", label: "Galician" },
  { value: "ka", label: "Georgian" },
  { value: "de", label: "German" },
  { value: "el", label: "Greek" },
  { value: "gn", label: "Guarani" },
  { value: "gu", label: "Gujarati" },
  { value: "ht", label: "Haitian Creole" },
  { value: "ha", label: "Hausa" },
  { value: "haw", label: "Hawaiian" },
  { value: "iw", label: "Hebrew" },
  { value: "hi", label: "Hindi" },
  { value: "hmn", label: "Hmong" },
  { value: "hu", label: "Hungarian" },
  { value: "is", label: "Icelandic" },
  { value: "ig", label: "Igbo" },
  { value: "ilo", label: "Ilocano" },
  { value: "id", label: "Indonesian" },
  { value: "ga", label: "Irish Gaelic" },
  { value: "it", label: "Italian" },
  { value: "ja", label: "Japanese" },
  { value: "jw", label: "Javanese" },
  { value: "kn", label: "Kannada" },
  { value: "kk", label: "Kazakh" },
  { value: "km", label: "Khmer" },
  { value: "rw", label: "Kinyarwanda" },
  { value: "gom", label: "Konkani" },
  { value: "ko", label: "Korean" },
  { value: "kri", label: "Krio" },
  { value: "ku", label: "Kurdish (Kurmanji)" },
  { value: "ckb", label: "Kurdish (Sorani)" },
  { value: "ky", label: "Kyrgyz" },
  { value: "lo", label: "Lao" },
  { value: "la", label: "Latin" },
  { value: "lv", label: "Latvian" },
  { value: "ln", label: "Lingala" },
  { value: "lt", label: "Lithuanian" },
  { value: "lg", label: "Luganda" },
  { value: "lb", label: "Luxembourgish" },
  { value: "mk", label: "Macedonian" },
  { value: "mai", label: "Maithili" },
  { value: "mg", label: "Malagasy" },
  { value: "ms", label: "Malay" },
  { value: "ml", label: "Malayalam" },
  { value: "mt", label: "Maltese" },
  { value: "mi", label: "Maori" },
  { value: "mr", label: "Marathi" },
  { value: "mni-Mtei", label: "Meiteilon (Manipuri)" },
  { value: "lus", label: "Mizo" },
  { value: "mn", label: "Mongolian" },
  { value: "my", label: "Myanmar (Burmese)" },
  { value: "ne", label: "Nepali" },
  { value: "no", label: "Norwegian" },
  { value: "or", label: "Odia (Oriya)" },
  { value: "om", label: "Oromo" },
  { value: "ps", label: "Pashto" },
  { value: "fa", label: "Persian" },
  { value: "pl", label: "Polish" },
  { value: "pt", label: "Portuguese" },
  { value: "pa", label: "Punjabi" },
  { value: "qu", label: "Quechua" },
  { value: "ro", label: "Romanian" },
  { value: "ru", label: "Russian" },
  { value: "sm", label: "Samoan" },
  { value: "sa", label: "Sanskrit" },
  { value: "gd", label: "Scots Gaelic" },
  { value: "nso", label: "Sepedi" },
  { value: "sr", label: "Serbian" },
  { value: "st", label: "Sesotho" },
  { value: "sn", label: "Shona" },
  { value: "sd", label: "Sindhi" },
  { value: "si", label: "Sinhala" },
  { value: "sk", label: "Slovak" },
  { value: "sl", label: "Slovenian" },
  { value: "so", label: "Somali" },
  { value: "es", label: "Spanish" },
  { value: "su", label: "Sundanese" },
  { value: "sw", label: "Swahili" },
  { value: "sv", label: "Swedish" },
  { value: "tg", label: "Tajik" },
  { value: "ta", label: "Tamil" },
  { value: "tt", label: "Tatar" },
  { value: "te", label: "Telugu" },
  { value: "th", label: "Thai" },
  { value: "ti", label: "Tigrinya" },
  { value: "ts", label: "Tsonga" },
  { value: "tr", label: "Turkish" },
  { value: "tk", label: "Turkmen" },
  { value: "ak", label: "Twi" },
  { value: "uk", label: "Ukrainian" },
  { value: "ur", label: "Urdu" },
  { value: "ug", label: "Uyghur" },
  { value: "uz", label: "Uzbek" },
  { value: "vi", label: "Vietnamese" },
  { value: "cy", label: "Welsh" },
  { value: "xh", label: "Xhosa" },
  { value: "yi", label: "Yiddish" },
  { value: "yo", label: "Yoruba" },
  { value: "zu", label: "Zulu" },
];

export const countryCodes = [
  "af",
  "al",
  "dz",
  "ad",
  "ao",
  "ag",
  "ar",
  "am",
  "au",
  "at",
  "az",
  "bs",
  "bh",
  "bd",
  "bb",
  "by",
  "be",
  "bz",
  "bj",
  "bt",
  "bo",
  "ba",
  "bw",
  "br",
  "bn",
  "bg",
  "bf",
  "bi",
  "ci",
  "cv",
  "kh",
  "cm",
  "ca",
  "cf",
  "td",
  "cl",
  "cn",
  "co",
  "km",
  "cg",
  "cr",
  "hr",
  "cu",
  "cy",
  "cz",
  "cd",
  "dk",
  "dj",
  "dm",
  "do",
  "ec",
  "eg",
  "sv",
  "gq",
  "er",
  "ee",
  "sz",
  "et",
  "fj",
  "fi",
  "fr",
  "ga",
  "gm",
  "ge",
  "de",
  "gh",
  "gr",
  "gd",
  "gt",
  "gn",
  "gw",
  "gy",
  "ht",
  "va",
  "hn",
  "hu",
  "is",
  "in",
  "id",
  "ir",
  "iq",
  "ie",
  "il",
  "it",
  "jm",
  "jp",
  "jo",
  "kz",
  "ke",
  "ki",
  "kw",
  "kg",
  "la",
  "lv",
  "lb",
  "ls",
  "lr",
  "ly",
  "li",
  "lt",
  "lu",
  "mg",
  "mw",
  "my",
  "mv",
  "ml",
  "mt",
  "mh",
  "mr",
  "mu",
  "mx",
  "fm",
  "md",
  "mc",
  "mn",
  "me",
  "ma",
  "mz",
  "mm",
  "na",
  "nr",
  "np",
  "nl",
  "nz",
  "ni",
  "ne",
  "ng",
  "kp",
  "mk",
  "no",
  "om",
  "pk",
  "pw",
  "ps",
  "pa",
  "pg",
  "py",
  "pe",
  "ph",
  "pl",
  "pt",
  "qa",
  "ro",
  "ru",
  "rw",
  "kn",
  "lc",
  "vc",
  "ws",
  "sm",
  "st",
  "sa",
  "sn",
  "rs",
  "sc",
  "sl",
  "sg",
  "sk",
  "si",
  "sb",
  "so",
  "za",
  "kr",
  "ss",
  "es",
  "lk",
  "sd",
  "sr",
  "se",
  "ch",
  "sy",
  "tj",
  "tz",
  "th",
  "tl",
  "tg",
  "to",
  "tt",
  "tn",
  "tr",
  "tm",
  "tv",
  "ug",
  "ua",
  "ae",
  "gb",
  "us",
  "uy",
  "uz",
  "vu",
  "ve",
  "vn",
  "ye",
  "zm",
  "zw",
];

export const cardColorPallete = [
  { dataBg_1: "#517AFA", dataBg_2: "#C5FEFF" },
  { dataBg_1: "#374793", dataBg_2: "#C5FEFF" },
  { dataBg_1: "#D51A47", dataBg_2: "#FFB1DB" },
  { dataBg_1: "#FF8F03", dataBg_2: "#FFD5A1" },
  { dataBg_1: "#805F37", dataBg_2: "#CCFFAC" },
  { dataBg_1: "#469EA6", dataBg_2: "#BAF9FF" },
  { dataBg_1: "#194F92", dataBg_2: "#C1DDFF" },
  { dataBg_1: "#6474E5", dataBg_2: "#CED4FF" },
  { dataBg_1: "#F53163", dataBg_2: "#FFEDE8" },
  { dataBg_1: "#683B2B", dataBg_2: "#FFE9A7" },
  { dataBg_1: "#F9D326", dataBg_2: "#FFEEA2" },
  { dataBg_1: "#57F1B1", dataBg_2: "#DEFFC9" },
  { dataBg_1: "#A8BE72", dataBg_2: "#F1FFD0" },
  { dataBg_1: "#223CCF", dataBg_2: "#C7D0FF" },
  { dataBg_1: "#E61313", dataBg_2: "#FFC9C9" },
  { dataBg_1: "#210972", dataBg_2: "#D4C7FF" },
  { dataBg_1: "#000000", dataBg_2: "#C3C3C3" },
  { dataBg_1: "#41B853", dataBg_2: "#C4FFCD" },
  { dataBg_1: "#D89D1A", dataBg_2: "#FFEABC" },
  { dataBg_1: "#E1EA35", dataBg_2: "#FBFFB1" },
];

export const WhatsAppMessageStatus = [
  { value: "sent", label: "Sent" },
  { value: "delivered", label: "Delivered" },
  { value: "read", label: "Read" },
  { value: "failed", label: "Failed" },
];
