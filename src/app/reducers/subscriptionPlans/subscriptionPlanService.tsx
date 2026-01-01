import axios from "axios";
import {
  ALL_SUBSCRIPTION_PLAN,
  ACTIVE_SUBSCRIPTION_PLAN,
} from "@src/app/helpers/config";

export const GetAllSubscriptionPlans = async () => {
  const res = await axios.get(`${ALL_SUBSCRIPTION_PLAN}`);
  return res.data;
};

export const GetActiveSubscriptionPlans = async () => {
  const res = await axios.get(`${ACTIVE_SUBSCRIPTION_PLAN}`);
  return res.data;
};
