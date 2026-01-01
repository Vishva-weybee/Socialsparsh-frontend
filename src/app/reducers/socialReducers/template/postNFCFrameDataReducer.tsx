import { NFC_FRAME_IMAGE_FAILURE, NFC_FRAME_IMAGE_SUCEESS, NFC_FRAME_IMAGE_REQUEST } from "../actionTypes";

const initialState = {
    loading: false,
    framesData: {},
    error: "",
};

interface actionObject {
    type: string;
    payload: any;
}

const postNFCFrameDataReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case NFC_FRAME_IMAGE_REQUEST:
            return {
                ...state,
                loading: true,
                framesData: {},
                error: "",
            };
        case NFC_FRAME_IMAGE_SUCEESS:
            return {
                ...state,
                loading: false,
                error: "",
                framesData: action.payload,
            };
        case NFC_FRAME_IMAGE_FAILURE:
            return {
                ...state,
                loading: false,
                framesData: {},
                error: action.payload,
            };
        default:
            return state;
    }
};

export { postNFCFrameDataReducer };
