import {
  GET_COUNTRY_CODE_FAILURE,
  GET_COUNTRY_CODE_REQUEST,
  GET_COUNTRY_CODE_SUCCESS,
} from "./actionTypes";

export interface initialStateProps {
  loading: boolean;
  countryCode: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  countryCode: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const countryCodeReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_COUNTRY_CODE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_COUNTRY_CODE_SUCCESS:
      return {
        ...state,
        loading: false,
        countryCode: action.payload,
      };
    case GET_COUNTRY_CODE_FAILURE:
      return {
        ...state,
        loading: false,
        countryCode: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { countryCodeReducer };
