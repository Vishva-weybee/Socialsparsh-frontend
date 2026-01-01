import { GET_FRAMES_BY_USER_ID_FAILURE, GET_FRAMES_BY_USER_ID_REQUEST, GET_FRAMES_BY_USER_ID_SUCCESS } from "../actionTypes"

const initialState = {
    loading : false,
    frames : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const framesByUserIDReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case GET_FRAMES_BY_USER_ID_REQUEST : return {
            ...state,
            loading : true,
            error: ""
        }
        case GET_FRAMES_BY_USER_ID_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            frames : action.payload
        }
        case GET_FRAMES_BY_USER_ID_FAILURE : return {
            ...state,
            loading : false,
            frames : "",
            error : action.payload
        }
        default : return state
    }
}

export {framesByUserIDReducer}