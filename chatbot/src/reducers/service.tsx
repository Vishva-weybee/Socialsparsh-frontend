import axios from "axios";

export const BASE_URL = "https://api.socialsparsh.weybee.in/";
// export const BASE_URL = "https://api.socialsparsh.com/";
// export const BASE_URL = "https://api.socialsparsh.staging.weybee.in/";

export const GetFlow = async (id: any, visitorUid: any) => {
  try {
    const res = await axios.get(
      `${BASE_URL}BOTChat/GetBotForFlow?botId=${id}${
        visitorUid ? "&visitorUid=" + visitorUid : ""
      }&Referer=${window.location.href}`
    );
    return res.data.data;
  } catch (err: any) {
    return err.message;
  }
};

export const SaveConversation = async (data: any) => {
  try {
    const res = axios.post(`${BASE_URL}BOTChat/SaveUserReply`, data);
    return res;
  } catch (err: any) {
    return err.message;
  }
};

export const GetNextMessageService = async (
  botId: number,
  questionId: number = 0,
  userReply: any = {},
  target: string = "",
  visitorId: any
) => {
  try {
    const res = await axios.post(
      `${BASE_URL}BOTChat/GetFlowQuestion?botId=${botId}&VisitorUUId=${visitorId}&target=${target}&questionId=${questionId}`,
      userReply
    );
    return res;
  } catch (err: any) {
    return err.message;
  }
};
