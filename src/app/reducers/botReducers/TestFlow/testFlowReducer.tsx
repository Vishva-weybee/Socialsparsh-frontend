import { TEST_FLOW_END, TEST_FLOW_FAIL, TEST_FLOW_START } from "../actionTypes"

export interface action {
    type: string
    payload: any
}

interface initialState {
    loading: boolean
    botTestFlow: object,
    visitorUId: string
    testFlowError: string
}

const initialState = {
    loading: false,
    botTestFlow: [],
    testFlowError: ""
}

const testFlowReducer = (state = initialState, action: action) => {
    switch (action.type) {
        case TEST_FLOW_START:
            return {
                ...state,
                loading: true,
                botTestFlow: [],
                testFlowError: ""
            }

        case TEST_FLOW_END:
            return {
                ...state,
                loading: false,
                botTestFlow: action.payload,
                visitorUId: action.payload.visitorUId,
                testFlowError: ""
            }

        case TEST_FLOW_FAIL:
            return {
                ...state,
                loading: false,
                // botTestFlow: action.payload,
                testFlowError: action.payload
            }

        default:
            return state
    }
}

export default testFlowReducer
