import { GET_ROLE_BY_ID_FAILURE, GET_ROLE_BY_ID_REQUEST, GET_ROLE_BY_ID_SUCCESS } from "../actionTypes"

const initialState = {
    loading : false,
    roleById : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const rolesByIdReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case GET_ROLE_BY_ID_REQUEST : return {
            ...state,
            loading : true,
            error: ""
        }
        case GET_ROLE_BY_ID_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            roleById : action.payload
        }
        case GET_ROLE_BY_ID_FAILURE : return {
            ...state,
            loading : false,
            roleById : "",
            error : action.payload
        }
        default : return state
    }
}

export {rolesByIdReducer}