import { lazy } from "react";
import "react-toastify/dist/ReactToastify.css";
import {
  AI_LOGS,
  BOT_EDIT,
  BOT_SETTINGS,
  CMS_ADD_TEMPLATE,
  CMS_EDIT_TEMPLATE,
  CMS_TEMPALTE,
  CRON_LOGS,
  CRON_JOBS,
  INSTALLATION,
  KNOWN_USER_CHAT_LOG,
  LEADS,
  MY_BOT,
  NOTIFICATIONS,
  PACKAGE_ADD,
  PACKAGE_MASTER,
  SOCIAL_ADD_FRAME_TEMP,
  NFC_ADD_FRAME_TEMP,
  SOCIAL_ADD_TEMPLATE_FIELD,
  SOCIAL_ADD_TEMPLATE_LAYOUT,
  SOCIAL_CATEGORY_ADD,
  SOCIAL_CATEGORY_EDIT,
  SOCIAL_CATEGORY_LIST,
  SOCIAL_EDIT_TEMPLATE_FIELD,
  SOCIAL_EDIT_TEMPLATE_LAYOUT,
  SOCIAL_SUB_CATEGORY_ADD,
  SOCIAL_SUB_CATEGORY_EDIT,
  SOCIAL_SUB_CATEGORY_LIST,
  SOCIAL_TAG_ADD,
  SOCIAL_TAG_EDIT,
  SOCIAL_TAG_LIST,
  SOCIAL_TAG_LIST_NEW,
  SOCIAL_TEMPLATE_ADD,
  SOCIAL_TEMPLATE_EDIT,
  SOCIAL_TEMPLATE_FIELD_LIST,
  SOCIAL_TEMPLATE_FIELD_LIST_NEW,
  SOCIAL_TEMPLATE_FRAMES,
  SOCIAL_TEMPLATE_LIST,
  SOCIAL_TEMPLATE_LIST_NEW,
  // UNKNOWN_USER_CHAT_LOG, // Commented out - Unknown Chats feature removed
  USER_BUSINESS_CAT,
  USER_BUSINESS_DETAILS,
  USER_COMPANY_DETAILS,
  USER_DETAILS,
  USER_FRAMES,
  USER_LISTING,
  USER_SOCIAL_ACCOUNT,
  IMPORT_USERS,
  NFC_CARD_FRAMES,
  NFC_EDIT_TEMPLATE_LAYOUT,
  NFC_ADD_TEMPLATE_LAYOUT,
  RENEWAL_REMINDER_LOG,
  PLAN_LOGS,
  PAYMENT_LOGS,
} from "../helpers/RoutesConstant";
import EditUser from "@components/pages/admin/Users/EditUser";
import { ErrorsPage } from "@components/errors/ErrorsPage";
import AdminLayout from "@src/app/components/Layout/Admin/AdminLayout";
import CmsTemplates from "@components/commomComponent/cms/CmsAdmin/CmsTemplates";
import CmsAddTemplate from "@components/commomComponent/cms/CmsAdmin/CmsAddTemplate";
import CreateFrame from "@components/pages/admin/frame/CreateFrame";
import CreateNFCFrame from "@components/pages/admin/NFC_Frame/CreateFrame";
import ProfileBusinessDetails from "@components/pages/profile/ProfileBusinessDetails";
import BusinessCat from "@components/pages/profile/BusinessCat";
import Demographics from "@components/pages/profile/Demographics";
import ProfileConnectedAccounts from "@components/pages/profile/ProfileConnectedAccounts";
import KnownChats from "@components/pages/admin/chats/KnownChats";
// import UnKnownChats from "@components/pages/admin/chats/UnKnownChats"; // Commented out - Unknown Chats feature removed
import PlanReminderChats from "@components/pages/admin/chats/PlanReminderChats"
import UserAILog from "@components/pages/admin/ai_log/UserAILog";
import PackagesList from "@components/pages/admin/Subscription/packages";
import AddPackage from "@components/pages/admin/Subscription/AddPackage";
import ViewPayment from "@components/pages/admin/payment/ViewPayment";
import ViewPosts from "@components/pages/admin/manage/ViewPosts";
import ViewWeb from "@components/pages/admin/manage/ViewWeb";
import ViewBots from "@components/pages/admin/manage/ViewBots";
import ViewCampaign from "@components/pages/admin/manage/ViewCampaign";
import ViewCards from "@components/pages/admin/manage/ViewCards";
import ViewPostsDetails from "@components/pages/admin/manage/ViewPostsDetails";
import DeployBot from "@components/pages/bot/InstallBot/DeployBot";
import { BotSettings } from "@components/pages/bot/Settings/BotSettings";
import Canvas from "@components/pages/bot/EditBot/Canvas";
import LeadsNew from "@components/pages/bot/Leads/LeadsNew";
import CreateCard from "../components/pages/card/FormComponents/CreateCard";
import CreateCampaign from "../components/pages/campaign/CreateCampaign";
import { CampaignVisitors } from "../components/pages/campaign/CampaignVisitors";
import UserFrames from "../components/pages/profile/components/UserFrames";
import Notifications from "../components/pages/profile/Notifications";
import { NOTIFICATION_SETTINGS } from "../helpers/config";
import ProfileHeaderComponent from "../components/pages/profile/ProfileHeaderComponent";
import CardVisitor from "../components/pages/card/Leads/CardVisitor";
import CronLogs from "../components/pages/admin/cron/CronLogs";
import CronJobs from "../components/pages/admin/cron/CronJobs";
import ImportUsers from "../components/pages/admin/import_users/ImportUsers";
import ViewPlan from "@components/pages/admin/plan/ViewPlan";
import AdminDashboard from "../components/pages/admin/dashboard/AdminDashboard";

const UserList = lazy(() => import("@components/pages/admin/UserList"));

const TemplateFrames = lazy(
  () => import("@src/app/components/pages/admin/frame/TemplateFrames")
);
const NFCCardFrames = lazy(
  () => import("@src/app/components/pages/admin/NFC_Frame/TemplateFrames")
);
const ViewTemplateField = lazy(
  () => import("@components/pages/social/templateField/ViewTemplateField")
);
const ViewSubCategory = lazy(
  () => import("@components/pages/social/category/ViewSubCategory")
);
const ViewCategory = lazy(
  () => import("@components/pages/social/category/ViewCategory")
);
const ViewTag = lazy(() => import("@components/pages/social/tag/ViewTag"));
const ViewTemplate = lazy(
  () => import("@components/pages/social/template/ViewTemplate")
);
const AddCategory = lazy(
  () => import("@components/pages/social/category/AddCategory")
);
const AddSubCategory = lazy(
  () => import("@components/pages/social/category/AddSubCategory")
);
const AddTag = lazy(() => import("@components/pages/social/tag/AddTag"));
const AddTemplate = lazy(
  () => import("@components/pages/social/template/AddTemplate")
);
const AddTemplateField = lazy(
  () => import("@components/pages/social/templateField/AddTemplateField")
);
// admin routes with some condition
export const getAdminRoutes = () => {
  return [
    // { path: USER_AND_ROLES, element: <UsersAndRoles />, index: true },
    {
      path: `${USER_DETAILS}/:userName`,
      element: <EditUser />,
      children: [
        {
          path: `${USER_COMPANY_DETAILS}/:id`,
          element: <ProfileBusinessDetails />,
        },
        {
          path: `${USER_BUSINESS_CAT}/:id`,
          element: <BusinessCat />,
        },
        {
          path: `${USER_BUSINESS_DETAILS}/:id`,
          element: <Demographics />,
        },
        {
          path: `${USER_SOCIAL_ACCOUNT}/:id`,
          element: <ProfileConnectedAccounts />,
        },
        {
          path: `${NOTIFICATIONS}/:id`,
          element: <Notifications />,
        },
        {
          path: `${USER_FRAMES}/:id`,
          element: <UserFrames />,
        },
      ],
    },

    {
      path: "",
      element: <AdminLayout />,
      children: [
        {
          path: "",
          index: true,
          element: <AdminDashboard />,
        },
        {
          path: SOCIAL_TEMPLATE_LIST_NEW,
          element: <ViewTemplate />,
        },
        { path: SOCIAL_TAG_LIST_NEW, element: <ViewTag /> },
        {
          path: SOCIAL_CATEGORY_LIST,
          element: <ViewCategory />,
        },
        {
          path: SOCIAL_SUB_CATEGORY_LIST,
          element: <ViewSubCategory />,
        },
        {
          path: SOCIAL_TEMPLATE_FIELD_LIST_NEW,
          element: <ViewTemplateField />,
        },
        {
          path: SOCIAL_TEMPLATE_FRAMES,
          element: <TemplateFrames />,
        }, 
        {
          path: NFC_CARD_FRAMES,
          element: <NFCCardFrames />,
        },
        { path: USER_LISTING, element: <UserList /> },
        { path: CMS_TEMPALTE, element: <CmsTemplates /> },
        { path: CMS_ADD_TEMPLATE, element: <CmsAddTemplate /> },
        { path: `${CMS_EDIT_TEMPLATE}/:id`, element: <CmsAddTemplate /> },
        { path: `${KNOWN_USER_CHAT_LOG}`, element: <KnownChats /> },
        { path: `${RENEWAL_REMINDER_LOG}`, element: <PlanReminderChats /> },
        // { path: `${UNKNOWN_USER_CHAT_LOG}`, element: <UnKnownChats /> }, // Commented out - Unknown Chats feature removed
        { path: `${AI_LOGS}`, element: <UserAILog /> },
        { path: `${CRON_LOGS}`, element: <CronLogs /> },
        { path: `${CRON_JOBS}`, element: <CronJobs /> },
        { path: `${IMPORT_USERS}`, element: <ImportUsers /> },
        { path: `${PACKAGE_MASTER}`, element: <PackagesList /> },
        { path: `${PACKAGE_MASTER}/:id`, element: <AddPackage /> },
        { path: `${PACKAGE_ADD}`, element: <AddPackage /> },
        { path: `${PAYMENT_LOGS}`, element: <ViewPayment /> },
        { path: `${PLAN_LOGS}`, element: <ViewPlan /> },
        {
          path: "manage",
          children: [
            {
              path: `post`,
              children: [
                {
                  path: "",
                  element: <ViewPosts isWeb={false} />,
                },
                {
                  path: ":id",
                  element: <ViewPostsDetails />,
                },
              ],
            },
            {
              path: `web`,
              children: [
                {
                  path: "",
                  element: <ViewPosts isWeb={true} />,
                },
                {
                  path: ":id",
                  element: <ViewPostsDetails />,
                },
              ],
            },
            {
              path: `website`,
              element: <ViewWeb />,
            },
            { path: `card`, element: <ViewCards /> },
            {
              path: `bot`,
              children: [
                {
                  path: "",
                  element: <ViewBots />,
                },
              ],
            },
            { path: `campaign`, element: <ViewCampaign /> },
          ],
        },
      ],
    },
    {
      path: `manage/bot`,
      children: [
        {
          path: ":botId",
          element: <Canvas />,
        },
        {
          path: `${LEADS}/:botId`,
          element: <LeadsNew />,
        },
        {
          path: `${INSTALLATION}/:botId`,
          element: <DeployBot />,
        },

        {
          path: `${BOT_SETTINGS}/:botId`,
          element: <BotSettings />,
        },
      ],
    },
    {
      path: `manage/card`,
      children: [
        {
          path: ":cardId",
          element: <CreateCard />,
        },
        {
          path: "analytics/:cardId",
          element: <CardVisitor />,
        },
      ],
    },
    {
      path: `manage/campaign`,
      children: [
        {
          path: ":campId",
          element: <CreateCampaign />,
        },
        {
          path: "visitor/:campId",
          element: <CampaignVisitors />,
        },
      ],
    },
    //template routes
    { path: SOCIAL_TEMPLATE_ADD, element: <AddTemplate /> },
    {
      path: SOCIAL_TEMPLATE_EDIT,
      element: <AddTemplate />,
    },
    {
      path: SOCIAL_TEMPLATE_LIST,
      element: <ViewTemplate />,
    },

    {
      path: SOCIAL_ADD_TEMPLATE_LAYOUT,
      element: <CreateFrame />,
    },
    {
      path: `${SOCIAL_EDIT_TEMPLATE_LAYOUT}/:id`,
      element: <CreateFrame />,
    },
    {
      path: NFC_ADD_TEMPLATE_LAYOUT,
      element: <CreateNFCFrame />,
    },
    {
      path: `${NFC_EDIT_TEMPLATE_LAYOUT}/:id`,
      element: <CreateNFCFrame />,
    },

    ////////////////////////////////////////////////////////////
    {
      isPrivate: true,
      path: `${SOCIAL_ADD_FRAME_TEMP}`,
      element: <CreateFrame />,
    },
    {
      isPrivate: true,
      path: `${SOCIAL_ADD_FRAME_TEMP}/:id`,
      element: <CreateFrame />,
    },

    {
      isPrivate: true,
      path: `${NFC_ADD_FRAME_TEMP}`,
      element: <CreateNFCFrame />,
    },
    {
      isPrivate: true,
      path: `${NFC_ADD_FRAME_TEMP}/:id`,
      element: <CreateNFCFrame />,
    },
    ////////////////////////////////////////////////////////////

    {
      path: SOCIAL_ADD_TEMPLATE_FIELD,
      element: <AddTemplateField />,
    },
    {
      path: `${SOCIAL_EDIT_TEMPLATE_FIELD}/:id`,
      element: <AddTemplateField />,
    },
    {
      path: SOCIAL_TEMPLATE_FIELD_LIST,
      element: <ViewTemplateField />,
    },

    //category & sub-category
    { path: SOCIAL_CATEGORY_ADD, element: <AddCategory /> },
    {
      path: SOCIAL_CATEGORY_EDIT,
      element: <AddCategory />,
    },
    { path: SOCIAL_CATEGORY_LIST, element: <ViewCategory /> },

    {
      path: SOCIAL_SUB_CATEGORY_ADD,
      element: <AddSubCategory />,
    },
    {
      path: SOCIAL_SUB_CATEGORY_EDIT,
      element: <AddSubCategory />,
    },
    {
      path: SOCIAL_SUB_CATEGORY_LIST,
      element: <ViewSubCategory />,
    },
    // Tag
    { path: SOCIAL_TAG_LIST, element: <ViewTag /> },
    { path: SOCIAL_TAG_ADD, element: <AddTag /> },
    { path: `${SOCIAL_TAG_EDIT}`, element: <AddTag /> },
    //error page
    { path: "*", element: <ErrorsPage /> },
  ];
};
