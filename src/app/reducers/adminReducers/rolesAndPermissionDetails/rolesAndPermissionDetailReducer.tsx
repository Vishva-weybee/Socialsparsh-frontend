import { GET_ROLES_AND_PERMISSIONS_FAILURE, GET_ROLES_AND_PERMISSIONS_REQUEST, GET_ROLES_AND_PERMISSIONS_SUCCESS } from "../actionTypes"

const initialState = {
    loading : false,
    rolesAndPermissionData : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const rolesAndPermissionDetailReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case GET_ROLES_AND_PERMISSIONS_REQUEST : return {
            ...state,
            loading : true,
            error: ""
        }
        case GET_ROLES_AND_PERMISSIONS_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            rolesAndPermissionData : action.payload
        }
        case GET_ROLES_AND_PERMISSIONS_FAILURE : return {
            ...state,
            loading : false,
            rolesAndPermissionData : "",
            error : action.payload
        }
        default : return state
    }
}

export {rolesAndPermissionDetailReducer}