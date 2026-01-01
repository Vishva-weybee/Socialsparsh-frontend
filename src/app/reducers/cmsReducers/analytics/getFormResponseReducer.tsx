import {
  GET_FORM_RESPONSE_FAILURE,
  GET_FORM_RESPONSE_REQUEST,
  GET_FORM_RESPONSE_SUCCESS,
} from "../actionTypes";
import moment from "moment";

const initialState = {
  loading: false,
  data: [],
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getFormResponseReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_FORM_RESPONSE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
        data: [],
      };
    case GET_FORM_RESPONSE_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: "",
        data: {
          ...action.payload,
          records: action.payload.records.map((contact: any) => {
            return {
              ...contact,
              date: moment(contact.date).format("DD-MM-YYYY hh:mm A"),
            };
          }),
        },
      };
    case GET_FORM_RESPONSE_FAILURE:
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

export { getFormResponseReducer };
