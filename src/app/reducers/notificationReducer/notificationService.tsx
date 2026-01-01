import {
  GET_NOTIFICATION_SETTINGS,
  NOTIFICATION_SETTINGS,
} from "@src/app/helpers/config";
import axios from "axios";

export const getNotificationService = async (id?: string) => {
  const res = await axios.get(
    `${GET_NOTIFICATION_SETTINGS}${id ? `?UserId=${id}` : ""}`
  );
  return res.data;
};

export const updateNotificationService = async (settings: any) => {
  const res = await axios.put(`${NOTIFICATION_SETTINGS}`, settings);
  return res.data;
};
