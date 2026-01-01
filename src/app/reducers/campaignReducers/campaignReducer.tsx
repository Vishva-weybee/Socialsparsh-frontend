import moment from "moment";
import {
  ADD_CAMPAIGN_FAILURE,
  ADD_CAMPAIGN_REQUEST,
  ADD_CAMPAIGN_SUCCESS,
  DELETE_CAMPAIGN_FAILURE,
  DELETE_CAMPAIGN_REQUEST,
  DELETE_CAMPAIGN_SUCCESS,
  GET_ALL_CAMPAIGN_FAILURE,
  GET_ALL_CAMPAIGN_REQUEST,
  GET_ALL_CAMPAIGN_SUCCESS,
  GET_CAMPAIGN_FAILURE,
  GET_CAMPAIGN_REQUEST,
  GET_CAMPAIGN_SUCCESS,
  GET_CAMPAIGN_VISITOR_FAILURE,
  GET_CAMPAIGN_VISITOR_REQUEST,
  GET_CAMPAIGN_VISITOR_SUCCESS,
} from "./actionTypes";

interface action {
  type: string;
  payload: any;
}

export interface ICampaign {
  allCampLoading: boolean;
  allCampData: any;
  allCampError: any;

  campByIdLoading: boolean;
  campByIdData: any;
  campByIdError: any;

  addCampLoading: boolean;
  addCamp: any;
  addCampError: any;

  deleteCampLoading: boolean;
  deleteCamp: any;
  deleteCampError: any;

  campVisitorLoading: boolean;
  campVisitorData: any;
  campVisitorError: any;
}

const initialState: ICampaign = {
  addCampLoading: false,
  addCampError: "",
  addCamp: "",

  campByIdLoading: false,
  campByIdData: "",
  campByIdError: "",

  allCampLoading: false,
  allCampData: "",
  allCampError: "",

  deleteCampLoading: false,
  deleteCamp: "",
  deleteCampError: "",

  campVisitorLoading: false,
  campVisitorData: {},
  campVisitorError: "",
};

const campaignReducer = (state = initialState, action: action) => {
  switch (action.type) {
    // Get all
    case GET_ALL_CAMPAIGN_REQUEST:
      return {
        ...state,
        allCampLoading: true,
        allCampData: {},
        allCampDataError: "",
      };

    case GET_ALL_CAMPAIGN_SUCCESS:
      return {
        ...state,
        allCampLoading: false,
        allCampData: action.payload,
        allCampDataError: "",
      };

    case GET_ALL_CAMPAIGN_FAILURE:
      return {
        ...state,
        allCampLoading: false,
        allCampData: {},
        allCampDataError: action.payload,
      };

    // Add new
    case ADD_CAMPAIGN_REQUEST:
      return {
        ...state,
        addCampLoading: true,
        addCamp: {},
        addCampError: "",
      };

    case ADD_CAMPAIGN_SUCCESS:
      return {
        ...state,
        addCampLoading: false,
        addCamp: action.payload,
        addCampError: "",
      };

    case ADD_CAMPAIGN_FAILURE:
      return {
        ...state,
        addCampLoading: false,
        addCamp: {},
        addCampError: action.payload,
      };

    // Get by Id
    case GET_CAMPAIGN_REQUEST:
      return {
        ...state,
        campByIdLoading: true,
        campByIdData: {},
        campByIdError: "",
      };

    case GET_CAMPAIGN_SUCCESS:
      return {
        ...state,
        campByIdLoading: false,
        campByIdData: action.payload,
        campByIdError: "",
      };

    case GET_CAMPAIGN_FAILURE:
      return {
        ...state,
        campByIdLoading: false,
        campByIdData: {},
        campByIdError: action.payload,
      };

    // delete
    case DELETE_CAMPAIGN_REQUEST:
      return {
        ...state,
        deleteCampLoading: true,
        deleteCamp: {},
        deleteCampError: "",
      };

    case DELETE_CAMPAIGN_SUCCESS:
      return {
        ...state,
        deleteCampLoading: false,
        deleteCamp: action.payload,
        deleteCampError: "",
      };

    case DELETE_CAMPAIGN_FAILURE:
      return {
        ...state,
        deleteCampLoading: false,
        deleteCamp: {},
        deleteCampError: action.payload,
      };

    // get visitors
    case GET_CAMPAIGN_VISITOR_REQUEST:
      return {
        ...state,
        campVisitorLoading: true,
        campVisitorData: {},
        campVisitorError: "",
      };

    case GET_CAMPAIGN_VISITOR_SUCCESS:
      return {
        ...state,
        campVisitorLoading: false,
        campVisitorData: action.payload,
        campVisitorError: "",
      };

    case GET_CAMPAIGN_VISITOR_FAILURE:
      return {
        ...state,
        campVisitorLoading: false,
        campVisitorData: {},
        campVisitorError: action.payload,
      };

    default:
      return state;
  }
};

export default campaignReducer;
