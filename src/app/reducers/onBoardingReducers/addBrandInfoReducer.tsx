import {
  ADD_BRAND_INFO_FAILURE,
  ADD_BRAND_INFO_REQUEST,
  ADD_BRAND_INFO_SUCCESS,
} from "./actionTypes";

export interface initialStateProps {
  loading: boolean;
  res: { data: BrandInformation };
  error: any;
  loadingGet: boolean;
  loadingPost: boolean;
}

const initialState: initialStateProps = {
  loading: false,
  loadingGet: false,
  loadingPost: false,
  res: {
    data: {
      id: 0,
      companyLogo: "",
      companyName: "",
      email: "",
      mobileNumber: "",
      website: undefined,
      address1: "",
      address2: "",
      address3: "",
      gstNumber: "",
      businessType: "",
      siteOneLineDescription: "",
      primary_keyword: [],
      secondary_keyword: [],
      aiDesription: "",
      userId: undefined,
      referralCode: "",
    },
  },
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
  method: string;
  updateStore: boolean;
}
export interface BrandInformation {
  id: number;
  companyLogo: string;
  companyName: string;
  email: string;
  mobileNumber: string;
  website: any;
  address1: string;
  address2: string;
  address3: string;
  gstNumber: string;
  businessType: string;
  siteOneLineDescription: string;
  primary_keyword: string[];
  secondary_keyword: string[];
  aiDesription: string;
  userId: any;
  referralCode: string;
}

const addBrandInfoReducer = (state = initialState, action: actionObject) => {
  if (action.method == "get") {
    switch (action.type) {
      case ADD_BRAND_INFO_REQUEST:
        return {
          ...state,
          loading: true,
          loadingGet: true,
        };

      case ADD_BRAND_INFO_SUCCESS:
        return {
          ...state,
          loading: false,
          loadingGet: false,

          res: action.payload,
        };
      case ADD_BRAND_INFO_FAILURE:
        return {
          ...state,
          loading: false,
          loadingGet: false,

          res: {},
          error: action.payload,
        };

      default:
        return state;
    }
  } else {
    switch (action.type) {
      case ADD_BRAND_INFO_REQUEST:
        return {
          ...state,
          loading: true,
          loadingPost: true,
        };

      case ADD_BRAND_INFO_SUCCESS:
        return {
          ...state,
          loading: false,
          loadingPost: false,

          res: action.updateStore ? action.payload : state.res,
        };
      case ADD_BRAND_INFO_FAILURE:
        return {
          ...state,
          loading: false,
          loadingPost: false,

          // res: {},
          error: action.payload,
        };

      default:
        return state;
    }
  }
};

export { addBrandInfoReducer };
