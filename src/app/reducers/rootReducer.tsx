import { combineReducers } from "redux";
import socialReducer from "./socialReducers";
import cmsReducer from "./cmsReducers/index";
import botReducer from "./botReducers";
import authReducer from "./authReducer";
import billingReducer from "./billingReducer";
import adminReducers from "./adminReducers";
import cardReducers from "./cardReducers";
import onBoardingReducers from "./onBoardingReducers";
import PaymentMethodReducer from "./paymentReducers";
import subscriptionPlanReducer from "./subscriptionPlans";
import deleteUserAccReducer from "./deleteUserAccReducer";
import campaignReducer from "./campaignReducers";
import notificationReducer from "./notificationReducer";
import countryCodeReducer from "./countryCodeReducer";
import whatsppAccountReducer from "./whatsappReducers/index"

export const appReducer = combineReducers({
  ...socialReducer,
  ...botReducer,
  ...cmsReducer,
  ...authReducer,
  ...adminReducers,
  ...cardReducers,
  ...onBoardingReducers,
  ...billingReducer,
  ...PaymentMethodReducer,
  ...subscriptionPlanReducer,
  ...countryCodeReducer,
  ...deleteUserAccReducer,
  ...campaignReducer,
  ...notificationReducer,
  ...whatsppAccountReducer
});

export const rootReducer = (state: any, action: any) => {
  if (action.type === "USER_LOGOUT") {
    return appReducer(undefined, action);
  }

  return appReducer(state, action);
};
