import { GET_BUSINESS_CAT_BY_ID_FAILURE, GET_BUSINESS_CAT_BY_ID_SUCCESS, GET_BUSINESS_CAT_BY_ID_REQUEST } from "../actionTypes";

export interface initialStateProps {
  loading: boolean;
  businessCatById: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  businessCatById: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getBusinessCatByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_BUSINESS_CAT_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_BUSINESS_CAT_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        businessCatById: action.payload,
      };
    case GET_BUSINESS_CAT_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        businessCatById: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { getBusinessCatByIdReducer };
