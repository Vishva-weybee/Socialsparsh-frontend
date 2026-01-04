import {
  AI_LOGS,
  CMS_TEMPALTE,
  CRON_LOGS,
  CRON_JOBS,
  KNOWN_USER_CHAT_LOG,
  LOG,
  MANAGE_BOT,
  MANAGE_CAMPAIGN,
  MANAGE_CARD,
  MANAGE_POST,
  MANAGE_WEB,
  MANAGE_WEBSITE,
  PACKAGE_MASTER,
  PAYMENT_LOGS,
  SOCIAL_CATEGORY_LIST,
  SOCIAL_SUB_CATEGORY_LIST,
  SOCIAL_TAG_LIST_NEW,
  SOCIAL_TEMPLATE_FRAMES,
  SOCIAL_TEMPLATE_LIST_NEW,
  // UNKNOWN_USER_CHAT_LOG, // Commented out - Unknown Chats feature removed
  USER_LISTING,
  IMPORT_USERS,
  NFC_CARD_FRAMES,
  RENEWAL_REMINDER_LOG,
  PLAN_LOGS,
} from "@src/app/helpers/RoutesConstant";

export interface SidebarItem {
  key: string;
  name: string;
  isExternal?: boolean;
}

export interface SidebarSection {
  title: string;
  icon?: string;
  list: SidebarItem[];
}

const sidebar_data: SidebarSection[] = [
  // Group 1 - Users & Billing
  {
    title: "Group 1",
    icon: "/media/icons/duotune/art/art002.svg",
    list: [
      {
        key: USER_LISTING + "?SortColumn=registrationDate&SortType=Desc",
        name: "Users",
      },
      {
        key: IMPORT_USERS,
        name: "Import Users",
      },
      {
        key: PACKAGE_MASTER,
        name: "Subscription Packages",
      },
      {
        key: PAYMENT_LOGS + "?SortColumn=invoiceDate&SortType=Desc",
        name: "Payment Logs",
      },
      {
        key: `${PLAN_LOGS}?SortColumn=invoiceDate&SortType=Desc`,
        name: "Plan Logs",
      },
    ],
  },
  // Group 2 - Master Data
  {
    title: "Group 2",
    icon: "/media/icons/duotune/general/gen022.svg",
    list: [
      {
        key: SOCIAL_CATEGORY_LIST,
        name: "Category",
      },
      {
        key: SOCIAL_SUB_CATEGORY_LIST,
        name: "Sub Category",
      },
      {
        key: SOCIAL_TAG_LIST_NEW,
        name: "Tag",
      },
      {
        key: SOCIAL_TEMPLATE_LIST_NEW,
        name: "Template",
      },
      {
        key: SOCIAL_TEMPLATE_FRAMES,
        name: "Frame",
      },
      {
        key: NFC_CARD_FRAMES,
        name: "NFC Frame",
      },
      {
        key: CMS_TEMPALTE,
        name: "Web Template",
      },
    ],
  },
  // Group 3 - Content Management
  {
    title: "Group 3",
    icon: "/media/icons/duotune/communication/com003.svg",
    list: [
      {
        key: MANAGE_POST,
        name: "Posts",
      },
      {
        key: MANAGE_WEBSITE,
        name: "Websites",
      },
      {
        key: MANAGE_WEB,
        name: "Web Updates",
      },
      {
        key: MANAGE_CARD,
        name: "Cards",
      },
      {
        key: MANAGE_BOT,
        name: "Bots",
      },
      {
        key: MANAGE_CAMPAIGN,
        name: "Campaigns",
      },
      { name: "Contacts", key: "contact-logs" },
      { name: "CRM", key: "crm-logs" },
      { name: "Inquiry Logs", key: "crm/inquiry" },
    ],
  },
  // Group 4 - Chats & Reminders
  {
    title: "Group 4",
    list: [
      {
        key: KNOWN_USER_CHAT_LOG,
        name: "WhatsApp Communication",
      },
      // {
      //   key: UNKNOWN_USER_CHAT_LOG,
      //   name: "Unknown Chats",
      // }, // Commented out - Unknown Chats feature removed
      {
        key: RENEWAL_REMINDER_LOG,
        name: "Renewal Reminders",
      },
    ],
  },
  // Group 5 - Logs
  {
    title: "Group 5",
    list: [
      {
        key: AI_LOGS,
        name: "AI Logs",
      },
      {
        key: CRON_LOGS + "?SortColumn=StartTime&SortType=Desc",
        name: "Cron Logs",
      },
    ],
  },
  // Group 6 - Jobs
  {
    title: "Group 6",
    list: [
      {
        key: "HANGFIRE_DASHBOARD",
        name: "Background Jobs",
        isExternal: true,
      },
      {
        key: CRON_JOBS,
        name: "Cron Jobs",
      },
    ],
  },
];
export default sidebar_data;
