import { POST_FRAME_IMAGE_FAILURE, POST_FRAME_IMAGE_SUCEESS, POST_FRAME_IMAGE_REQUEST } from "../actionTypes";

const initialState = {
    loading: false,
    framesData: {},
    error: "",
};

interface actionObject {
    type: string;
    payload: any;
}

const postFrameDataReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case POST_FRAME_IMAGE_REQUEST:
            return {
                ...state,
                loading: true,
                framesData: {},
                error: "",
            };
        case POST_FRAME_IMAGE_SUCEESS:
            return {
                ...state,
                loading: false,
                error: "",
                framesData: action.payload,
            };
        case POST_FRAME_IMAGE_FAILURE:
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

export { postFrameDataReducer };
