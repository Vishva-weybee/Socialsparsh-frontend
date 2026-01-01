import { GET_USERS_DATA_FOR_FRAME_FAILURE, GET_USERS_DATA_FOR_FRAME_REUEST, GET_USERS_DATA_FOR_FRAME_SUCCESS } from "../actionTypes"

const initialState = {
    loading: false,
    userData: {},
    error: ""
}

interface actionObject {
    type: string,
    payload: any
}

const FrameWithUserDataReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case GET_USERS_DATA_FOR_FRAME_REUEST:
            return {
                ...state,
                loading: true,
                error: ""
            }

        case GET_USERS_DATA_FOR_FRAME_SUCCESS:
            return {
                ...state,
                loading: false,
                error: "",
                userData: action.payload
            }

        case GET_USERS_DATA_FOR_FRAME_FAILURE:
            return {
                ...state,
                loading: false,
                userData: "",
                error: action.payload
            }

        default:
            return state
    }
}

export { FrameWithUserDataReducer }