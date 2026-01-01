import { ADD_TAG_FAILURE, ADD_TAG_REQUEST, ADD_TAG_SUCCESS } from "../actionTypes"

const initialState = {
    loading : false,
    tagData : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const tagReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case ADD_TAG_REQUEST : return {
            ...state,
            loading : true,
            error: ""
        }
        case ADD_TAG_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            tagData : action.payload
        }
        case ADD_TAG_FAILURE : return {
            ...state,
            loading : false,
            tagData : "",
            error : action.payload
        }
        default : return state
    }
}

export {tagReducer}
