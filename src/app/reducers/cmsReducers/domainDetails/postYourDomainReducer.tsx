import { POST_YOUR_DOMAIN_FAILURE, POST_YOUR_DOMAIN_REQUEST, POST_YOUR_DOMAIN_SUCCESS } from "../actionTypes";

export interface initialStateProps {
  loadingOur: boolean;
  loadingYour: boolean;
  res: any;
  error: any;
}

const initialState: initialStateProps = {
  loadingOur: false,
  loadingYour: false,
  res: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
  domain: string;
}

const postYourDomainReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case POST_YOUR_DOMAIN_REQUEST:
      return {
        ...state,
        loadingOur: action.domain == "ourDomain" ? true : null,
        loadingYour: action.domain == "yourDomain" ? true : null,
      };
    case POST_YOUR_DOMAIN_SUCCESS:
      return {
        ...state,
        res: action.payload,
        loadingOur: action.domain == "ourDomain" ? false : null,
        loadingYour: action.domain == "yourDomain" ? false : null,
      };
    case POST_YOUR_DOMAIN_FAILURE:
      return {
        ...state,
        res: {},
        error: action.payload,
        loadingOur: action.domain == "ourDomain" ? false : null,
        loadingYour: action.domain == "yourDomain" ? false : null,
      };

    default:
      return state;
  }
};

export { postYourDomainReducer };
