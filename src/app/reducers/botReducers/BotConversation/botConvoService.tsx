import axios from "axios"
import { BOT_SAVE_CONVERSATION } from "../../../helpers/config"

export const SaveConversation = async (data: any) => {
        const res = axios
            .post(`${BOT_SAVE_CONVERSATION}`, data);
        return res;
}