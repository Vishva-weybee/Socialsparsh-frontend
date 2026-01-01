import { GET_CHAT_USER, GET_CHAT_USER_BY_ID, GET_PAYMENT_REMINDER_CHAT_USER } from "@src/app/helpers/config";
import axios, { AxiosResponse } from "axios";

export interface Conversations {
  userName: string;
  companyName: string;
  companyLogo: string;
  lastMessageDate: string;
  unReadCount: number;
}

export interface Messages {
  from : string;
  to:string;
  businessResponseBody: any;
  isBusinessMessage: boolean;
  message: string;
  messageType: string;
  time: string;
  userResponseBody: any;
  sentDate? : string |null;
  deliveredDate? : string |null;
  readDate? : string |null;
}

interface ChatUserListResponse {
  data: Conversations[];
  success: boolean;
  message: string | null;
  error: {
    errorCode: number;
    errorMessage: string;
  };
}
interface ChatUserMessageResponse {
  data: {
    pageNumber: number;
    companyLogo: string;
    companyName: string;
    message: Messages[];
  };
  success: boolean;
  message: string | null;
  error: {
    errorCode: number;
    errorMessage: string;
  };
}

export interface WhatsAppResponseBody {
  messaging_product: string;
  to: string;
  type: string;
  recipient_type: string;
  template: Template;
  audio: any;
  context: any;
  document: any;
  image: any;
  video: any;
  interactive: any;
  text: any;
}

export interface Template {
  name: string;
  language: Language;
  components: Component[];
}

interface Language {
  code: string;
}

export interface Component {
  type: string;
  sub_type: any;
  index: any;
  parameters: Parameter[];
}

interface Parameter {
  type: string;
  text?: string;
  image?: Image;
  document: any;
  video: any;
}

interface Image {
  id: any;
  link: string;
  caption: any;
}

export const fetchChatUserList = (ListType: string, search: string) =>
  axios
    .get(`${GET_CHAT_USER}/${ListType}${search && "?search=" + search}`)
    .then((response: AxiosResponse<ChatUserListResponse>) => response.data);

export const fetchChatMessage = (userId: string | null, pageParam: number) =>
  axios
    .get(`${GET_CHAT_USER_BY_ID}${userId}?PageNumber=${pageParam}`)
    .then((response: AxiosResponse<ChatUserMessageResponse>) => response.data);

export const fetchPaymentReminderMessage = (userId : string | null , pageParam : number) => 
  axios
  .get(`${GET_PAYMENT_REMINDER_CHAT_USER}${userId}?PageNumber=${pageParam}`)
  .then((response : AxiosResponse<ChatUserMessageResponse>) => response.data)