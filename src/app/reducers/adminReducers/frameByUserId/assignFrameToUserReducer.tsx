import { GET_ALL_USER_LIST_FAILURE, GET_ALL_USER_LIST_REUEST, GET_ALL_USER_LIST_SUCCESS, SET_FRAME_TO_USER_FAILURE, SET_FRAME_TO_USER_REUEST, SET_FRAME_TO_USER_SUCCESS } from "../actionTypes"

const initialState = {
    loading: false,
    userList: {},
    error: "",

    postLoading: false,
    postError: "",
}

interface actionObject {
    type: string,
    payload: any
}

const assignFrameToUserReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case GET_ALL_USER_LIST_REUEST: return {
            ...state,
            loading: true,
            error: ""
        }
        case GET_ALL_USER_LIST_SUCCESS: return {
            ...state,
            loading: false,
            error: "",
            userList: action.payload
        }
        case GET_ALL_USER_LIST_FAILURE: return {
            ...state,
            loading: false,
            userList: "",
            error: action.payload
        }

        case SET_FRAME_TO_USER_SUCCESS: return {
            ...state,
            postLoading: false,
            postError: "",
        }

        case SET_FRAME_TO_USER_FAILURE: return {
            ...state,
            postLoading: false,
            postError: action.payload,
        }

        case SET_FRAME_TO_USER_REUEST: return {
            ...state,
            postLoading: true,
            postError: ""
        }

        default: return state
    }
}

export { assignFrameToUserReducer }
