import { PUBLISH_SITE_FAILURE, PUBLISH_SITE_REQUEST, PUBLISH_SITE_SUCCESS } from "../actionTypes";

export interface initialStateProps {
  loading: boolean;
  loadingOur: boolean;
  loadingYour: boolean;
  res: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  loadingOur: false,
  loadingYour: false,
  res: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
  isYourDomain: boolean;
}

const hostWebsiteReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case PUBLISH_SITE_REQUEST:
      return {
        ...state,
        loading: true,
        loadingOur: !action.isYourDomain ? true : null,
        loadingYour: action.isYourDomain ? true : null,
      };
    case PUBLISH_SITE_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
        loadingOur: !action.isYourDomain ? false : null,
        loadingYour: action.isYourDomain ? false : null,
      };
    case PUBLISH_SITE_FAILURE:
      return {
        ...state,
        loading: false,
        res: {},
        error: action.payload,
        loadingOur: !action.isYourDomain ? false : null,
        loadingYour: action.isYourDomain ? false : null,
      };

    default:
      return state;
  }
};

export { hostWebsiteReducer };
