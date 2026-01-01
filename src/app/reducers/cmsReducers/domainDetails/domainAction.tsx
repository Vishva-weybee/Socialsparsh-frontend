import { useNavigate } from "react-router";
import { showToastMessageFailure } from "../../../helpers/helperFunction";
import {
  POST_YOUR_DOMAIN_FAILURE,
  POST_YOUR_DOMAIN_SUCCESS,
  POST_YOUR_DOMAIN_REQUEST,
  GET_YOUR_DOMAIN_FAILURE,
  GET_YOUR_DOMAIN_SUCCESS,
  GET_YOUR_DOMAIN_REQUEST,
  PUBLISH_SITE_FAILURE,
  PUBLISH_SITE_SUCCESS,
  PUBLISH_SITE_REQUEST,
} from "../actionTypes";
import {
  addYourDomainService,
  getYourDomainService,
  publishYourDomainService,
} from "./domainService";
import { CMS_ANALYTICS } from "@src/app/helpers/RoutesConstant";

const Request = (
  type: string,
  isYourDomain?: boolean | null,
  domain?: string
) => {
  return {
    type: type,
    isYourDomain: isYourDomain ? isYourDomain : null,
    domain: domain,
  };
};
const Success = (
  type: string,
  data: object,
  isYourDomain?: boolean | null,
  domain?: string
) => {
  return {
    type: type,
    payload: data,
    isYourDomain: isYourDomain ? isYourDomain : null,
    domain: domain,
  };
};
const Failure = (
  type: string,
  error: string,
  isYourDomain?: boolean | null,
  domain?: string
) => {
  return {
    type: type,
    payload: error,
    isYourDomain: isYourDomain ? isYourDomain : null,
    domain: domain,
  };
};

export const addYourDomainAction = (
  details: any,
  setIsAlertModal: any,
  domain: string,
  callback?: Function
) => {
  return async (dispatch: any) => {
    dispatch(Request(POST_YOUR_DOMAIN_REQUEST, null, domain));
    await addYourDomainService(details).then(
      (result: any) => {
        const domainData = result.data;
        // Update localStorage when adding domain
        if (domainData?.data) {
          localStorage.setItem('domainDetails', JSON.stringify(domainData.data));
        }
        dispatch(Success(POST_YOUR_DOMAIN_SUCCESS, domainData, null, domain));
        setIsAlertModal(domainData.data.isIndexFileExist);
        callback ? callback(domainData.data.isIndexFileExist) : null;
      },
      (error: any) => {
        dispatch(
          Failure(
            POST_YOUR_DOMAIN_FAILURE,
            error.response.data.error.errorMessage,
            null,
            domain
          )
        );
        showToastMessageFailure(error.response.data.error.errorMessage);
      }
    );
  };
};

export const getYourDomainAction = () => {
  return async (dispatch: any) => {
    dispatch(Request(GET_YOUR_DOMAIN_REQUEST));
    await getYourDomainService().then(
      (result: any) => {
        const domainData = result.data.data;
        // Save to localStorage for persistence across page refreshes
        localStorage.setItem('domainDetails', JSON.stringify(domainData));
        dispatch(Success(GET_YOUR_DOMAIN_SUCCESS, domainData));
      },
      (error: any) => dispatch(Failure(GET_YOUR_DOMAIN_FAILURE, error.message))
    );
  };
};

export const publishSiteAction = (
  templateId: any,
  callback: Function,
  isYourDomain?: boolean
) => {
  return async (dispatch: any) => {
    dispatch(Request(PUBLISH_SITE_REQUEST, isYourDomain && isYourDomain));
    await publishYourDomainService(
      templateId,
      isYourDomain && isYourDomain
    ).then(
      (result: any) => {
        const domainData = result.data.data;
        // Update localStorage when publishing (changes isHosted flag)
        localStorage.setItem('domainDetails', JSON.stringify(domainData));
        dispatch(
          Success(
            PUBLISH_SITE_SUCCESS,
            domainData,
            isYourDomain && isYourDomain
          )
        );
        callback(result);
      },
      (error: any) => {
        dispatch(
          Failure(
            PUBLISH_SITE_FAILURE,
            error.message,
            isYourDomain && isYourDomain
          )
        );
        showToastMessageFailure("Something went wrong");
      }
    );
  };
};
