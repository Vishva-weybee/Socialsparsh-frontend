import {NFC_CARD_DOWNLOAD_REQUEST, NFC_CARD_DOWNLOAD_SUCCESS, NFC_CARD_DOWNLOAD_FAILURE } from "../actionTypes";

const initialState = {
    loading: false,
    NFCCardData: {},
    error: "",
};

interface actionObject {
    type: string;
    payload: any;
}

const NFCCardDownloadDataReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case NFC_CARD_DOWNLOAD_REQUEST:
            return {
                ...state,
                loading: true,
                NFCCardData: {},
                error: "",
            };
        case NFC_CARD_DOWNLOAD_SUCCESS:
            return {
                ...state,
                loading: false,
                error: "",
                NFCCardData: action.payload,
            };
        case NFC_CARD_DOWNLOAD_FAILURE:
            return {
                ...state,
                loading: false,
                NFCCardData: {},
                error: action.payload,
            };
        default:
            return state;
    }
};

export { NFCCardDownloadDataReducer };
