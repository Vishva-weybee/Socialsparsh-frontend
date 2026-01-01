import { convertToLocalTime } from "@src/app/helpers/helperFunction";
import moment from "moment";
import {
  GET_SUBSCRIBERS_FAILURE,
  GET_SUBSCRIBERS_REQUEST,
  GET_SUBSCRIBERS_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  data: [],
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getSubscribersReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_SUBSCRIBERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
        data: [],
      };
    case GET_SUBSCRIBERS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        data: {
          ...action.payload,
          records: action.payload?.records?.map((sub: any) => {
            return {
              ...sub,
              date: moment(sub.date).format("DD-MM-YYYY hh:mm A"),
            };
          }),
        },
        success: true,
      };
    case GET_SUBSCRIBERS_FAILURE:
      return {
        ...state,
        loading: false,
        data: [],
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getSubscribersReducer };
