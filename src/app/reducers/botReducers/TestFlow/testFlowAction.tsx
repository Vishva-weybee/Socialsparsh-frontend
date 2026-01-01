import uuid from "react-uuid";
import { TEST_FLOW_END, TEST_FLOW_FAIL, TEST_FLOW_START } from "../actionTypes";
import { GetFlow } from "./testFlowService";

const fetchFlowRequest = () => {
  return { type: TEST_FLOW_START };
};
const fetchFlowSuccess = (data: any) => {
  return { type: TEST_FLOW_END, payload: data };
};
const fetchFlowFailure = (err: any) => {
  return { type: TEST_FLOW_FAIL, payload: err };
};

export const fetchTestFlow = (id: any) => {
  return async (dispatch: any) => {
    dispatch(fetchFlowRequest());
    await GetFlow(id).then(
      (result: any) => {
        const flow = result.data.data.records.map((chat: any, index: any) => ({ ...chat, sequence: index + 1 }));
        const data = { flow, visitorUId: uuid() };
        dispatch(fetchFlowSuccess(data));
      },
      (error: any) => {
        // showToastMessageFailure();
        dispatch(fetchFlowFailure(error.message));
      }
    );
  };
};
