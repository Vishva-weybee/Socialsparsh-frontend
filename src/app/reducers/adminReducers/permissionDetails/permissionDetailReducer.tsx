import { GET_PERMISSION_FAILURE, GET_PERMISSION_REQUEST, GET_PERMISSION_SUCCESS } from "../actionTypes"

const initialState = {
    loading : false,
    permissions : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const permissionDetailReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case GET_PERMISSION_REQUEST : return {
            ...state,
            loading : true,
            error: ""
        }
        case GET_PERMISSION_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            permissions : action.payload
        }
        case GET_PERMISSION_FAILURE : return {
            ...state,
            loading : false,
            permissions : "",
            error : action.payload
        }
        default : return state
    }
}

export {permissionDetailReducer}