/**
 * High level router.
 *
 * Note: It's recommended to compose related routes in internal router
 * components (e.g: `src/app/modules/Auth/pages/AuthPage`, `src/app/BasePage`).
 */

import { FC, lazy, useEffect, Suspense } from "react";
// import { Routes, Route, HashRouter, Navigate } from "react-router-dom";
import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { LinkedInCallback } from "react-linkedin-login-oauth2";
import { connect } from "react-redux";
import {
  ADD_UPDATE,
  BOT_EDIT,
  BOT_SETTINGS,
  BUSINESS_CAT,
  CAMPAIGN_LISTING,
  CAMPAIGN_VISITORS,
  CARD_LISTING,
  CMS_ADD_LATEST_UPDATES,
  CMS_ANALYTICS,
  CMS_CONTACT_FORM_RESPONSE,
  CMS_LATEST_UPDATES,
  CMS_LATEST_UPDATES_BY_ID,
  CMS_MANAGE_CONTENT,
  CMS_NEWSLETTER_SUBSCRIBERS,
  CMS_PUBLISH_WEBSITE,
  CMS_SELECT_TEMPLATE,
  CMS_TEMPLATE,
  CONNECT_WHATSAPP_BUSINESS,
  COPY_CARD,
  CREATE_CAMPAIGN,
  CREATE_CARD,
  EDIT_CAMPAIGN,
  EDIT_CARD,
  HELP_SUPPORT,
  HOME_PAGE,
  INSIGHTS,
  INSTALLATION,
  LEADS,
  LOCATION,
  MESSAGE_TEMPLATE,
  MY_BOT,
  MY_PROFILE,
  NEW_BOT,
  NOTIFICATIONS,
  ON_BOARDING,
  PAYMENT_PROCESSING,
  PAYMENT_SUCCESS,
  PROFILE_BUSINESS_DETAILS,
  PROFILE_CONNECTED_ACCOUNTS,
  SOCIAL_CREATE_FRAMES,
  SOCIAL_TEMPLATE_UI,
  SOCIAL_VIEW_FRAMES,
  SOCIAL_VIEW_POST,
  USER_BILLING,
  WHATSAPP_ACCOUNT,
  WHATSAPP_CAMPAIGN,
  WHATSAPP_CAMPAIGN_DETAILS,
  VIEW_WHATSAPP_MESSAGE_CAMPAIGN,
  WHATSAPP_CONTACTS,
  WHATSAPP_CONTACT_MESSAGES,
  WHATSAPP_GROUP,
  WHATSAPP_MESSAGES,
} from "@helpers/RoutesConstant";
import ReactGA from "react-ga4";

import { loginDetails } from "@reducers/authReducer/Login/loginAction";
import { Logout, useAuth } from "@components/auth";
import { WithChildren } from "@src/_metronic/helpers";
import { getAdminRoutes } from "./AdminRoutes";
import App from "@src/App";
import RedirectRoute from "@components/auth/RedirectRoute";

import Loader from "@components/commomComponent/common/Loader";
import AppScreen from "@src/app/components/pages/appScreen";
import { BotSettings } from "../components/pages/bot/Settings/BotSettings";
import LinkedInMobileRedirect from "../components/commomComponent/common/LinkedInMobileRedirect";
import { MyCampaign } from "../components/pages/campaign/MyCampaign";
import { CampaignVisitors } from "../components/pages/campaign/CampaignVisitors";
import { initializeGA } from "../helpers/react-ga";
import PaymentProcessing from "../components/pages/paymentProcessing";
import Notifications from "../components/pages/profile/Notifications";
import CardVisitor from "../components/pages/card/Leads/CardVisitor";
import PaymentSuccess from "@components/pages/PaymentSuccess";
import CreateFrame from "../components/pages/admin/frame/CreateFrame";
// import GroupList from "../components/pages/whatsapp/contact/GroupList";
import MessageCampaignList from "../components/pages/whatsapp/messages/messageCampaignList";
import MessageDetailsList from "../components/pages/whatsapp/messages/messageDetailsList";
import CreateMessageCampaign from "../components/pages/whatsapp/messages/CreateMessageCampaign";
import ViewMessageCampaign from "../components/pages/whatsapp/messages/ViewMessageCampaign";
import ContactMessagesList from "../components/pages/whatsapp/contact/ContactMessagesList";
import MessagesList from "../components/pages/whatsapp/messages/MessagesList";
import CRMLayout from "../components/Layout/CRM/CRMLayout";

const ErrorsPage = lazy(() => import("@components/errors/ErrorsPage"));

// Layout Imports
const MasterLayout = lazy(() => import("../../_metronic/layout/MasterLayout"));
const PostLayout = lazy(() => import("../components/Layout/Post/PostLayout"));
const WebLayout = lazy(() => import("@components/Layout/Web/WebLayout"));
const CardLayout = lazy(() => import("@components/Layout/Card/CardLayout"));
const BotLayout = lazy(() => import("@components/Layout/Bot/BotLayout"));
const HelpAndSupportLayout = lazy(
  () => import("@components/Layout/HelpAndSupport/HelpAndSupportLayout")
);
const HelpAndSupport = lazy(
  () => import("@components/pages/helpSupport/HelpAndSupport")
);
const CampaignLayout = lazy(
  () => import("@components/Layout/Campaign/CampaignLayout")
);
const WhatsAppLayout = lazy(
  () => import("@components/Layout/WhatsApp/WhatsAppLayout")
);
const ProfileLayout = lazy(
  () => import("@components/Layout/Profile/ProfileLayout")
);
const AuthLayout = lazy(
  () => import("@src/app/components/Layout/Auth/AuthLayout")
);

const CardListing = lazy(
  () => import("@src/app/components/pages/card/MyCards/CardListing")
);
const MainScreen = lazy(() => import("@src/app/components/pages/appScreen"));

const MyProfile = lazy(() => import("@components/pages/profile/MyProfile"));
const OTPScreen = lazy(() => import("@components/auth/components/OTPScreen"));
const BusinessDetails = lazy(
  () => import("@components/commomComponent/cms/websiteForm/BusinessDetails")
);
const ResetPassword = lazy(
  () => import("@components/auth/components/ResetPassword")
);
const OTPInput = lazy(() => import("@components/auth/components/OTPInput"));
//auth without header
const Terms = lazy(
  () => import("@src/app/components/PrivacyPolicies/TermsAndCondition")
);
const PrivacyPolicy = lazy(
  () => import("@components/PrivacyPolicies/PrivacyPolicy")
);
//profile routes
const BillingStatus = lazy(
  () =>
    import("@src/app/components/pages/profile/components/Billing/BillingStatus")
);
const ProfileBusinessDetails = lazy(
  () => import("@components/pages/profile/ProfileBusinessDetails")
);
const ProfileConnectedAccounts = lazy(
  () => import("@components/pages/profile/ProfileConnectedAccounts")
);

const BusinessCat = lazy(() => import("@components/pages/profile/BusinessCat"));
const Demographics = lazy(
  () => import("@components/pages/profile/Demographics")
);

const MyPostDetailView = lazy(
  () =>
    import(
      "@src/app/components/pages/social/userPanelTemplate/myPost/MyPostDetailView"
    )
);

const AddPost = lazy(
  () => import("@components/pages/social/userPanelTemplate/addPost/AddPost")
);
const MyFrameListing = lazy(
  () =>
    import(
      "@src/app/components/pages/social/userPanelTemplate/myFrames/MyFrameListing"
    )
);
const Home = lazy(
  () => import("@components/commomComponent/cms/selectTemplate/SelectTemplate")
);

const CreateNewBot = lazy(
  () => import("@components/pages/bot/NewBot/CreateNewBot")
);
const MyPostsNew = lazy(
  () =>
    import(
      "@src/app/components/pages/social/userPanelTemplate/myPost/MyPostsNew"
    )
);
const MainComponent = lazy(
  () =>
    import(
      "@src/app/components/pages/social/userPanelTemplate/home/mainComponent"
    )
);
const Canvas = lazy(() => import("@components/pages/bot/EditBot/Canvas"));
const MyBot = lazy(() => import("@components/pages/bot/MyBot/MyBot"));
const LeadsNew = lazy(() => import("@components/pages/bot/Leads/LeadsNew"));
const DeployBot = lazy(
  () => import("@components/pages/bot/InstallBot/DeployBot")
);
const Conversation = lazy(
  () => import("@components/pages/bot/Leads/Conversation")
);

const WebsiteForm = lazy(
  () => import("@components/commomComponent/cms/websiteForm/WebsiteForm")
);
const PublishWebsite = lazy(
  () => import("@components/commomComponent/cms/publishWebsite/PublishWebsite")
);
const ProtectedRoute = lazy(() => import("@components/auth/ProtectedRoute"));
const CreateCard = lazy(
  () => import("@src/app/components/pages/card/FormComponents/CreateCard")
);
const CreateCampaign = lazy(
  () => import("@components/pages/campaign/CreateCampaign")
);
const NewLogin = lazy(
  () => import("@src/app/components/auth/components/Signin")
);
const NewRegistration = lazy(
  () => import("@src/app/components/auth/components/Signup")
);
const SignInWithOtp = lazy(
  () => import("@components/auth/components/SignInWithOtp")
);
const LatestUpdates = lazy(
  () => import("@components/commomComponent/cms/latestUpdates/LatestUpdates")
);
const AddUpdates = lazy(
  () => import("@components/commomComponent/cms/latestUpdates/AddUpdates")
);

const ContactFormRes = lazy(
  () =>
    import("@src/app/components/commomComponent/cms/analytics/ContactFormRes")
);
const Subcribers = lazy(
  () => import("@src/app/components/commomComponent/cms/analytics/Subcribers")
);
const Analytics = lazy(
  () => import("@src/app/components/commomComponent/cms/analytics/Analytics")
);
const ProfileHeaderComponent = lazy(
  () => import("@components/pages/profile/ProfileHeaderComponent")
);
const OnBoardingNew = lazy(
  () => import("@components/pages/onBoardingForm/OnBoardingNew")
);

const WhatsAppMainComponent = lazy(
  () => import("@components/pages/whatsapp/home/mainComponent")
);
const TemplateList = lazy(
  () => import("@components/pages/whatsapp/template/TemplateList")
);
const Connect = lazy(
  () =>
    import("@src/app/components/pages/whatsapp/account/ConnectWhatsAppAccount")
);
const ConnectWhatsAppAccount = lazy(
  () =>
    import("@src/app/components/pages/whatsapp/account/ConnectWhatsAppAccount")
);
const TemplateCreatePage = lazy(
  () => import("@components/pages/whatsapp/template/TemplateCreatePage")
);
const ContactList = lazy(
  () => import("@components/pages/whatsapp/contact/ContactList")
);
const GroupList = lazy(
  () => import("../components/pages/whatsapp/contact/GroupList")
);

const CRMPage = lazy(() => import("../components/Layout/CRM/CRMPage"));
const CRMInquiryPage = lazy(
  () => import("../components/pages/crm/inquiry/InquiryList")
);
/**
 * Base URL of the website.
 *
 * @see https://facebook.github.io/create-react-app/docs/using-the-public-folder
 */
const { BASE_URL } = import.meta.env;

type props = {
  currentUser: any;
};

const ValidUser: FC<props & WithChildren> = ({ currentUser, children }) => {
  return <>{currentUser ? children : <Navigate to="/auth" />}</>;
};

type Props = {
  getLoginDetails: Function;
};
initializeGA();

const AppRoutes: FC<Props> = ({ getLoginDetails }) => {
  const { currentUser } = useAuth();
  const adminRoutes = getAdminRoutes();
  useEffect(() => {
    const isPath = !window.location.href.includes("auth");
    if (isPath || currentUser) {
      getLoginDetails();
    }
  }, [getLoginDetails]);

  const browserRouter = createBrowserRouter(
    [
      {
        index: true,
        element: <RedirectRoute />,
      },
      // clear routes
      // { path: "logout", element:  <Suspense fallback={<Loader fullScreen />}><Logout /></Suspense> },
      {
        element: <App />,
        path: "/",
        children: [
          // authentication routes with header
          {
            element: <AuthLayout />,
            path: "/auth",
            children: [
              {
                path: "",
                element: <NewLogin />,
                index: true,
              },
              {
                path: "login",
                element: <NewLogin />,
              },
              {
                path: "registration",
                element: <NewRegistration />,
              },

              {
                path: "login-with-otp",
                element: <SignInWithOtp />,
              },
              {
                path: "otp",
                element: <OTPScreen />,
              },
            ],
          },
          // authentication routes without header
          {
            path: "/auth",
            children: [
              {
                path: "terms-and-conditions",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Terms />
                  </Suspense>
                ),
              },
              {
                path: "privacy-policy",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <PrivacyPolicy />
                  </Suspense>
                ),
              },
              {
                path: "linkedin-mobile-callback",
                element: <LinkedInMobileRedirect />,
              },
            ],
          },
          {
            path: HELP_SUPPORT,
            element: (
              <Suspense fallback={<Loader fullScreen />}>
                <HelpAndSupportLayout />
              </Suspense>
            ),
            children: [
              {
                index: true,
                element: <HelpAndSupport />,
              },
            ],
          },
          // Home Page
          {
            path: "",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User">
                  <Suspense fallback={<Loader fullScreen />}>
                    <MasterLayout />
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: HOME_PAGE,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <AppScreen />
                  </Suspense>
                ),
              },
            ],
          },
          {
            path: PAYMENT_PROCESSING,
            element: (
              <Suspense fallback={<Loader fullScreen />}>
                <PaymentProcessing />
              </Suspense>
            ),
          },
          {
            path: PAYMENT_SUCCESS,
            element: (
              <Suspense fallback={<Loader fullScreen />}>
                <PaymentSuccess />
              </Suspense>
            ),
          },
          {
            path: ON_BOARDING,
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User">
                  <Suspense fallback={<Loader fullScreen />}>
                    <OnBoardingNew />
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
          },

          // profile routes for common
          {
            path: "/profile",
            element: (
              <ValidUser currentUser={currentUser}>
                <Suspense fallback={<Loader fullScreen />}>
                  <ProfileLayout>
                    <MasterLayout />
                  </ProfileLayout>
                </Suspense>
              </ValidUser>
            ),
            children: [
              {
                path: MY_PROFILE,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyProfile />
                  </Suspense>
                ),
              },
              {
                path: USER_BILLING,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <BillingStatus />
                  </Suspense>
                ),
              },
              {
                path: HELP_SUPPORT,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <HelpAndSupport />
                  </Suspense>
                ),
              },
            ],
          },
          // profile routes for user
          {
            path: "/profile",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User">
                  <MasterLayout />
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: "",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ProfileHeaderComponent />
                  </Suspense>
                ),
                children: [
                  {
                    path: PROFILE_BUSINESS_DETAILS,
                    element: (
                      <Suspense fallback={<Loader fullScreen />}>
                        <ProfileBusinessDetails />
                      </Suspense>
                    ),
                  },
                  {
                    path: PROFILE_CONNECTED_ACCOUNTS,
                    element: (
                      <Suspense fallback={<Loader fullScreen />}>
                        <ProfileConnectedAccounts />
                      </Suspense>
                    ),
                  },
                  {
                    path: BUSINESS_CAT,
                    element: (
                      <Suspense fallback={<Loader fullScreen />}>
                        <BusinessCat />
                      </Suspense>
                    ),
                  },
                  {
                    path: LOCATION,
                    element: (
                      <Suspense fallback={<Loader fullScreen />}>
                        <Demographics />
                      </Suspense>
                    ),
                  },
                  {
                    path: NOTIFICATIONS,
                    element: (
                      <Suspense fallback={<Loader fullScreen />}>
                        <Notifications />
                      </Suspense>
                    ),
                  },
                  {
                    path: "linkedin",
                    element: (
                      <Suspense fallback={<Loader fullScreen />}>
                        <LinkedInCallback />
                      </Suspense>
                    ),
                  },
                ],
              },
            ],
          },
          // admin path
          {
            path: "/admin",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="Admin">
                  <MasterLayout />
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [...adminRoutes],
          },

          // user panel
          // social routes
          {
            path: "/post",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={1}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <PostLayout>
                      <MasterLayout />
                    </PostLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: SOCIAL_TEMPLATE_UI,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MainComponent />
                  </Suspense>
                ),
              },
              // add post route
              {
                path: `add-post/:id`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <AddPost />
                  </Suspense>
                ),
              },
              {
                path: `${SOCIAL_VIEW_POST}/:id`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyPostDetailView />
                  </Suspense>
                ),
              },
              {
                path: ADD_UPDATE,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <AddUpdates />
                  </Suspense>
                ),
              },
              {
                path: SOCIAL_VIEW_FRAMES,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyFrameListing />
                  </Suspense>
                ),
              },
              {
                path: SOCIAL_VIEW_POST,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyPostsNew />
                  </Suspense>
                ),
              },
              {
                path: SOCIAL_CREATE_FRAMES,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateFrame />
                  </Suspense>
                ),
              },
              {
                path: "*",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ErrorsPage />
                  </Suspense>
                ),
              },
            ],
          },
          // web routes
          {
            path: "/web",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={2}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <WebLayout>
                      <MasterLayout />
                    </WebLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: CMS_TEMPLATE,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Home />
                  </Suspense>
                ),
              },
              {
                path: CMS_SELECT_TEMPLATE,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Home />
                  </Suspense>
                ),
              },
              {
                path: `${CMS_PUBLISH_WEBSITE}/:id`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <PublishWebsite />
                  </Suspense>
                ),
              },

              {
                path: `${CMS_ANALYTICS}`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Analytics />
                  </Suspense>
                ),
              },
              {
                path: `${CMS_CONTACT_FORM_RESPONSE}`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ContactFormRes />
                  </Suspense>
                ),
              },

              {
                path: `${CMS_NEWSLETTER_SUBSCRIBERS}`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Subcribers />
                  </Suspense>
                ),
              },
              {
                path: `${CMS_MANAGE_CONTENT}/:id`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <WebsiteForm />
                  </Suspense>
                ),
              },
              {
                path: CMS_LATEST_UPDATES,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyPostsNew />
                  </Suspense>
                ),
              },
              {
                path: CMS_ADD_LATEST_UPDATES,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <AddUpdates />
                  </Suspense>
                ),
              },
              {
                path: `${CMS_LATEST_UPDATES_BY_ID}/:id`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyPostDetailView />
                  </Suspense>
                ),
              },
              {
                path: "*",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ErrorsPage />
                  </Suspense>
                ),
              },
            ],
          },
          // bot routes
          {
            path: "/bot",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={3}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <BotLayout>
                      <MasterLayout />
                    </BotLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: `${NEW_BOT}`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateNewBot />
                  </Suspense>
                ),
              },
              {
                path: `${BOT_EDIT}/:botId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Canvas />
                  </Suspense>
                ),
              },
              {
                path: MY_BOT,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyBot />
                  </Suspense>
                ),
              },

              {
                path: `${LEADS}/:botId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <LeadsNew />
                  </Suspense>
                ),
              },
              {
                path: `${INSTALLATION}/:botId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <DeployBot />
                  </Suspense>
                ),
              },
              // {
              //   path: `${LEADS}/:botId/:visitorId`,
              //   element: (
              //     <Suspense fallback={<Loader fullScreen />}>
              //       <Conversation />
              //     </Suspense>
              //   ),
              // },
              {
                path: `${BOT_SETTINGS}/:botId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <BotSettings />
                  </Suspense>
                ),
              },
              {
                path: "*",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ErrorsPage />
                  </Suspense>
                ),
              },
            ],
          },
          // card routes
          {
            path: "/card",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={4}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <CardLayout>
                      <MasterLayout />
                    </CardLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: CREATE_CARD,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateCard />
                  </Suspense>
                ),
              },
              {
                path: CARD_LISTING,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CardListing />
                  </Suspense>
                ),
              },
              {
                path: `${EDIT_CARD}:cardId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateCard />
                  </Suspense>
                ),
              },
              {
                path: `${COPY_CARD}:cardId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateCard />
                  </Suspense>
                ),
              },
              {
                path: `${LEADS}/:cardId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CardVisitor />
                  </Suspense>
                ),
              },
              // { path: `${GET_QR_CODE}:cardId`, element:  <Suspense fallback={<Loader fullScreen />}><QrCode /></Suspense> },
              {
                path: "*",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ErrorsPage />
                  </Suspense>
                ),
              },
            ],
          },
          // campaign routes
          {
            path: "/campaign",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={5}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <CampaignLayout>
                      <MasterLayout />
                    </CampaignLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: CAMPAIGN_LISTING,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MyCampaign />
                  </Suspense>
                ),
              },
              {
                path: CREATE_CAMPAIGN,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateCampaign />
                  </Suspense>
                ),
              },
              {
                path: `${EDIT_CAMPAIGN}:campId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateCampaign />
                  </Suspense>
                ),
              },
              {
                path: `${CAMPAIGN_VISITORS}/:campId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CampaignVisitors />
                  </Suspense>
                ),
              },
            ],
          },
          //whatsApp routes
          {
            path: "/whatsApp",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={6}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <WhatsAppLayout>
                      <MasterLayout />
                    </WhatsAppLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                path: INSIGHTS,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <WhatsAppMainComponent />
                  </Suspense>
                ),
              },
              // add post route
              {
                path: MESSAGE_TEMPLATE,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <TemplateList />
                  </Suspense>
                ),
              },
              {
                path: `${MESSAGE_TEMPLATE}/add`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <TemplateCreatePage />
                  </Suspense>
                ),
              },
              {
                path: CONNECT_WHATSAPP_BUSINESS,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <Connect />
                  </Suspense>
                ),
              },
              {
                path: WHATSAPP_ACCOUNT,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ConnectWhatsAppAccount />
                  </Suspense>
                ),
              },
              // {
              //   path: WHATSAPP_CONTACTS,
              //   element: (
              //     <Suspense fallback={<Loader fullScreen />}>
              //       <ContactList />
              //     </Suspense>
              //   ),
              // },
              {
                path: WHATSAPP_GROUP,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <GroupList />
                  </Suspense>
                ),
              },
              {
                path: WHATSAPP_CAMPAIGN,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MessageCampaignList />
                  </Suspense>
                ),
              },
              {
                path: `${WHATSAPP_CAMPAIGN_DETAILS}/:campId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MessageDetailsList />
                  </Suspense>
                ),
              },
              {
                path: `${WHATSAPP_CAMPAIGN}/add`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <CreateMessageCampaign />
                  </Suspense>
                ),
              },
              {
                path: `${VIEW_WHATSAPP_MESSAGE_CAMPAIGN}/:campId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ViewMessageCampaign />
                  </Suspense>
                ),
              },
              {
                path: `${WHATSAPP_CONTACT_MESSAGES}/:contactId`,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ContactMessagesList />
                  </Suspense>
                ),
              },
              {
                path: WHATSAPP_MESSAGES,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <MessagesList />
                  </Suspense>
                ),
              },

              {
                path: "*",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ErrorsPage />
                  </Suspense>
                ),
              },
            ],
          },

          // contact routes
          // {
          //   path: "/contact",
          //   element: (
          //     <ValidUser currentUser={currentUser}>
          //       <ProtectedRoute role="User" module={7}>
          //         <Suspense fallback={<Loader fullScreen />}>
          //           {/* Reusing MasterLayout for now, you can create AutomationLayout later */}
          //           <MasterLayout />
          //         </Suspense>
          //       </ProtectedRoute>
          //     </ValidUser>
          //   ),
          //   children: [
          //     {
          //       path: "dashboard",
          //       element: (
          //         <div className="card p-10 m-5 shadow-sm">
          //           <h1 className="fw-bold">Contact Dashboard</h1>
          //           <p className="text-gray-500">
          //             This module is currently under development.
          //           </p>
          //         </div>
          //       ),
          //     },
          //     {
          //       path: "*",
          //       element: (
          //         <Suspense fallback={<Loader fullScreen />}>
          //           <ErrorsPage />
          //         </Suspense>
          //       ),
          //     },
          //   ],
          // },

          // Standalone Contact Route
          // 1. Ensure GroupList is imported
          // import GroupList from "../components/pages/whatsapp/contact/GroupList";

          // Standalone Contact Route
          {
            path: "/contact",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={7}>
                  {/* We use MasterLayout here. If MasterLayout is lazy, 
            it should already be covered by a top-level Suspense */}
                  <MasterLayout />
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              {
                index: true,
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <ContactList />
                  </Suspense>
                ),
              },
              {
                path: "groups",
                element: (
                  <Suspense fallback={<Loader fullScreen />}>
                    <GroupList />
                  </Suspense>
                ),
              },
            ],
          },

          // CRM routes
          // {
          //   path: "/crm",
          //   element: (
          //     <ValidUser currentUser={currentUser}>
          //       <ProtectedRoute role="User" module={8}>
          //         <Suspense fallback={<Loader fullScreen />}>
          //           {/* Wrapping MasterLayout in CRMLayout makes the header trigger */}
          //           <CRMLayout>
          //             <MasterLayout />
          //           </CRMLayout>
          //         </Suspense>
          //       </ProtectedRoute>
          //     </ValidUser>
          //   ),
          //   children: [
          //     {
          //       path: "dashboard",
          //       element: (
          //         <Suspense fallback={<Loader fullScreen />}>
          //           <CRMPage />
          //         </Suspense>
          //       ),
          //     },
          //     {
          //       path: "leads", // Add this so the "Leads" tab has a place to go
          //       element: (
          //         <div className="card p-10 m-5">
          //           <h1>Leads Page here</h1>
          //         </div>
          //       ),
          //     },
          //   ],
          // },

          // 1. Lazy load the components
          // const CRMInquiry = lazy(() => import("../modules/crm/inquiry/InquiryList"));
          // const CRMInsights = lazy(() => import("../modules/crm/insights/Insights")); // Create later
          // const CRMFollowUp = lazy(() => import("../modules/crm/followup/FollowUpList")); // Create later

          // 2. Add to your createBrowserRouter children array
          {
            path: "/crm",
            element: (
              <ValidUser currentUser={currentUser}>
                <ProtectedRoute role="User" module={8}>
                  <Suspense fallback={<Loader fullScreen />}>
                    <CRMLayout>
                      <MasterLayout />
                    </CRMLayout>
                  </Suspense>
                </ProtectedRoute>
              </ValidUser>
            ),
            children: [
              { path: "insights", element: <div>Insights Page</div> },
              { path: "inquiry", element: <CRMInquiryPage /> }, // This is the page we just built
              { path: "follow-up", element: <div>Follow-up Page</div> },
              { path: "invoice", element: <div>Invoice Page</div> },
              // { path: "", element: <Navigate to="inquiry" /> }, // Default tab
            ],
          },

          // error
          {
            path: "/error",
            element: <ErrorsPage />,
          },
          // logout
          {
            path: "/logout",
            element: (
              <Suspense fallback={<Loader fullScreen />}>
                <Logout />
              </Suspense>
            ),
          },
        ],
      },
      {
        element: <ErrorsPage />,
        path: "*",
      },
    ],
    {
      basename: BASE_URL,
    }
  );

  browserRouter.subscribe((state) => {
    if (import.meta.env.VITE_REACT_APP_MODE === "live") {
      ReactGA.send({ hitType: "pageview", page: state.location.pathname });
    }
  });

  return (
    <RouterProvider
      router={browserRouter}
      fallbackElement={<Loader fullScreen />}
    />
  );
};

const mapStateToProps = (state: any) => {
  return {
    details: state.loginDetailsReducer.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getLoginDetails: () => dispatch(loginDetails()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AppRoutes);
