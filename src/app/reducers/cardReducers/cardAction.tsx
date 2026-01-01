import { AxiosResponse } from "axios";
import {
  showToastErrorMessage,
  showToastSuccessMessage,
} from "../../components/pages/card/helper";
import {
  searchparam,
  showToastMessageSuccess,
} from "../../helpers/helperFunction";
import {
  ADD_CARD_DATA_FAILURE,
  ADD_CARD_DATA_REQUEST,
  ADD_CARD_DATA_SUCCESS,
  GET_CARD_DATA_FAILURE,
  GET_CARD_DATA_REQUEST,
  GET_CARD_DATA_SUCCESS,
  GET_CARD_PDF_DATA_FAILURE,
  GET_CARD_PDF_DATA_REQUEST,
  GET_CARD_PDF_DATA_SUCCESS,
  GET_CARD_VISITOR_FAILURE,
  GET_CARD_VISITOR_REQUEST,
  GET_CARD_VISITOR_SUCCESS,
  GET_CARD_WITH_LINK_FAILURE,
  GET_CARD_WITH_LINK_REQUEST,
  GET_CARD_WITH_LINK_SUCCESS,
  GET_COPY_CARD_DATA_FAILURE,
  GET_COPY_CARD_DATA_REQUEST,
  GET_COPY_CARD_DATA_SUCCESS,
  GET_LINK_FAILURE,
  GET_LINK_REQUEST,
  GET_LINK_SUCCESS,
  UPDATE_CARD_DATA_FAILURE,
  UPDATE_CARD_DATA_REQUEST,
  UPDATE_CARD_DATA_SUCCESS,
  VIEW_CARD_DATA_FAILURE,
  VIEW_CARD_DATA_REQUEST,
  VIEW_CARD_DATA_SUCCESS,
} from "./actionTypes";
import {
  addCardDataService,
  deleteCardDataService,
  getCardDataService,
  getCardLinkService,
  getCardPdfDataService,
  getCardVisitorsService,
  getCardWithLinkService,
  getCopyCardDataService,
  updateCardDataService,
  viewCardDataService,
} from "./AddCardData/addCardDataService";
import { CardLogResponse } from "@src/app/services/admin/card";

const addCardDataRequest = (type: string) => {
  return {
    type: type,
  };
};
const addCardDataSuccess = (type: string, data: object) => {
  return {
    type: type,
    payload: data,
  };
};
const addCardDataFailure = (type: string, error: string) => {
  return {
    type: type,
    payload: error,
  };
};

export const addCardData = (
  formData: object,
  callback?: Function,
  errCallBack?: Function
) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(ADD_CARD_DATA_REQUEST));
    await addCardDataService(formData).then(
      (result: any) => {
        dispatch(addCardDataSuccess(ADD_CARD_DATA_SUCCESS, result));
        showToastMessageSuccess("Card Created Successfully");
        callback && callback();
      },
      (error: any) => {
        if(!error.response.success){
          showToastErrorMessage(error?.response?.data?.message);
          callback && callback();
        }
        if (error.response.data.error.errorCode != 402){
          dispatch(
            addCardDataFailure(ADD_CARD_DATA_FAILURE, error.response.data.error)
          );
          errCallBack && errCallBack(error);
        }
      }
    );
  };
};

export const viewCardData = (searchObj: searchparam) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(VIEW_CARD_DATA_REQUEST));

    await viewCardDataService(searchObj).then(
      (result: AxiosResponse<CardLogResponse>) =>
        dispatch(addCardDataSuccess(VIEW_CARD_DATA_SUCCESS, result.data)),
      (error: any) =>
        dispatch(addCardDataFailure(VIEW_CARD_DATA_FAILURE, error))
    );
  };
};

export const getCardData = (id: number) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(GET_CARD_DATA_REQUEST));
    await getCardDataService(id).then(
      (result: any) => {
        dispatch(addCardDataSuccess(GET_CARD_DATA_SUCCESS, result.data));
      },
      (error: any) => dispatch(addCardDataFailure(GET_CARD_DATA_FAILURE, error))
    );
  };
};

export const getCopyCardData = (id: number) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(GET_COPY_CARD_DATA_REQUEST));
    await getCopyCardDataService(id).then(
      (result: any) => {
        dispatch(addCardDataSuccess(GET_COPY_CARD_DATA_SUCCESS, result.data));
      },
      (error: any) => dispatch(addCardDataFailure(GET_COPY_CARD_DATA_FAILURE, error))
    );
  };
};

export const getCardPdfData = (id: number, callback: (data: any) => void) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(GET_CARD_PDF_DATA_REQUEST));
    await getCardPdfDataService(id).then(
      (result: any) => {
        dispatch(addCardDataSuccess(GET_CARD_PDF_DATA_SUCCESS, result.data));
        if (callback) callback(result.data);
      },
      (error: any) =>{ dispatch(addCardDataFailure(GET_CARD_PDF_DATA_FAILURE, error))
        if (callback) callback(false);
             showToastErrorMessage("Something went wrong");
      }
    );
  };
};

export const deleteCardByUser = (id: number, callback?: Function) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(GET_CARD_DATA_REQUEST));
    await deleteCardDataService(id).then(
      (result: any) => {
        dispatch(addCardDataSuccess(GET_CARD_DATA_SUCCESS, result));
        callback && callback();
      },
      (error: any) => {
        dispatch(addCardDataFailure(GET_CARD_DATA_FAILURE, error));
        showToastErrorMessage("Something went wrong");
      }
    );
  };
};

export const updateCardData = (
  fromData: object,
  id: any,
  callback?: Function,
  errCallBack?: Function
) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(UPDATE_CARD_DATA_REQUEST));
    await updateCardDataService(fromData, id).then(
      (result: any) => {
        {
          dispatch(addCardDataSuccess(UPDATE_CARD_DATA_SUCCESS, result.data));
          showToastSuccessMessage("Card Updated Succesfully");
          callback && callback();
        }
      },
      (error: any) => {
        dispatch(addCardDataFailure(UPDATE_CARD_DATA_FAILURE, error));
        errCallBack && errCallBack(error);
      }
    );
  };
};

export const getCardLink = (id: any, name: any) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(GET_LINK_REQUEST));

    await getCardLinkService(id, name).then(
      (result: any) =>
        dispatch(addCardDataSuccess(GET_LINK_SUCCESS, result.data)),
      (error: any) => dispatch(addCardDataFailure(GET_LINK_FAILURE, error))
    );
  };
};

export const getCardDataWithLink = (id: any, stringid: any) => {
  return async (dispatch: any) => {
    dispatch(addCardDataRequest(GET_CARD_WITH_LINK_REQUEST));

    await getCardWithLinkService(id, stringid).then(
      (result: any) =>
        dispatch(addCardDataSuccess(GET_CARD_WITH_LINK_SUCCESS, result.data)),
      (error: any) =>
        dispatch(addCardDataFailure(GET_CARD_WITH_LINK_FAILURE, error))
    );
  };
};

export const getCardVisitorAction = (
  cardId: string | Number,
  searchObj: searchparam
) => {
  return (dispatch: any) => {
    dispatch(addCardDataRequest(GET_CARD_VISITOR_REQUEST));
    getCardVisitorsService(cardId, searchObj).then(
      (result: any) => {
        dispatch(addCardDataSuccess(GET_CARD_VISITOR_SUCCESS, result));
      },
      (error: any) => {
        dispatch(addCardDataFailure(GET_CARD_VISITOR_FAILURE, error));
      }
    );
  };
};
