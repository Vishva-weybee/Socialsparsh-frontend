import { GET_USER_WITH_ROLES_FAILURE, GET_USER_WITH_ROLES_REQUEST, GET_USER_WITH_ROLES_SUCCESS } from "../actionTypes"

const initialState = {
    loading : false,
    userWithRolesData : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const userWithRoleDetailReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case GET_USER_WITH_ROLES_REQUEST : return {
            ...state,
            loading : true,
            error: ""
        }
        case GET_USER_WITH_ROLES_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            userWithRolesData : action.payload
        }
        case GET_USER_WITH_ROLES_FAILURE : return {
            ...state,
            loading : false,
            userWithRolesData : "",
            error : action.payload
        }
        default : return state
    }
}

export {userWithRoleDetailReducer}