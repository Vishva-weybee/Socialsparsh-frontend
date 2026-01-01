import { SET_DEFAULT_FRAME_FAILURE, SET_DEFAULT_FRAME_REUEST, SET_DEFAULT_FRAME_SUCCESS } from "../actionTypes"

const initialState = {
    loading: false,
    setDefault: {},
    error: ""
}

interface actionObject {
    type: string,
    payload: any
}

const SetDefaultFrameReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case SET_DEFAULT_FRAME_REUEST:
            return {
                ...state,
                loading: true,
                error: ""
            }

        case SET_DEFAULT_FRAME_SUCCESS:
            return {
                ...state,
                loading: false,
                error: "",
                setDefault: action.payload
            }

        case SET_DEFAULT_FRAME_FAILURE:
            return {
                ...state,
                loading: false,
                setDefault: "",
                error: action.payload
            }

        default:
            return state
    }
}

export { SetDefaultFrameReducer }