import axios from "axios";
import { BOT_GET_FLOW } from "../../../helpers/config";

export const GetFlow = async (id: any) => {
    const res = await axios
        .get(`${BOT_GET_FLOW}/${id}`);
    return res
}