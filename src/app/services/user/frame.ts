import axios from "axios";
import { DELETE_FRAME_LAYOUT } from "../../helpers/config";

//connect user google account
export const deleteFrameByID = (frameId: number) => {
  return axios.delete(`${DELETE_FRAME_LAYOUT}/${frameId}`);
};
