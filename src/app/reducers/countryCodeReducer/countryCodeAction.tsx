import {
  GET_COUNTRY_CODE_FAILURE,
  GET_COUNTRY_CODE_REQUEST,
  GET_COUNTRY_CODE_SUCCESS,
} from "./actionTypes";
import { getCountryCodeService } from "./countryCodeService";

const fetchRequest = (type: string) => {
  return {
    type: type,
  };
};
const fetchSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const fetchFailure = (type: string, error: string) => {
  return {
    type: type,
    error: error,
  };
};

export const getCountryCodesAction = () => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_COUNTRY_CODE_REQUEST));
    getCountryCodeService().then(
      (result: any) => dispatch(fetchSuccess(GET_COUNTRY_CODE_SUCCESS, result)),
      (error: any) => dispatch(fetchFailure(GET_COUNTRY_CODE_FAILURE, error))
    );
  };
};
