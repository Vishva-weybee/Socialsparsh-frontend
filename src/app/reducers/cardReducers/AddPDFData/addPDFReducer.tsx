import { ADD_PDF_BASE_64_FAILURE, ADD_PDF_BASE_64_REQUEST, ADD_PDF_BASE_64_SUCCESS, SAVE_PDF_BASE_64_TO_STORE } from "../actionTypes"

const initialState = {
    loading : false,
    pdfData : {},
    error : ""
}

interface actionObject {
    type : string,
    payload  : any
}

const addPDFReducer = (state = initialState, action : actionObject) => {
    switch(action.type){
        case ADD_PDF_BASE_64_REQUEST : return {
            ...state,
            loading : true
        }
        case ADD_PDF_BASE_64_SUCCESS : return {
            ...state,
            loading : false,
            error : "",
            pdfData : action.payload
        }
        case SAVE_PDF_BASE_64_TO_STORE : return {
            ...state,
            loading : false,
            error : "",
            pdfData : action.payload
        }
        case ADD_PDF_BASE_64_FAILURE : return {
            ...state,
            loading : false,
            pdfData : "",
            error : action.payload
        }
        default : return state
    }
}

export {addPDFReducer}
