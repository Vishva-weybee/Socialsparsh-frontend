import {
  GET_CARD_VISITOR_FAILURE,
  GET_CARD_VISITOR_REQUEST,
  GET_CARD_VISITOR_SUCCESS,
} from "./actionTypes";

const initialState: ICardVisitor = {
  cardVisitorLoading: false,
  cardVisitorData: {},
  cardVisitorError: "",
};

export interface ICardVisitor {
  cardVisitorLoading: boolean;
  cardVisitorData: any;
  cardVisitorError: any;
}

interface actionObject {
  type: string;
  payload: any;
}

const cardVisitorReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_CARD_VISITOR_REQUEST:
      return {
        ...state,
        cardVisitorLoading: true,
        cardVisitorData: {},
        cardVisitorError: "",
      };

    case GET_CARD_VISITOR_SUCCESS:
      return {
        ...state,
        cardVisitorLoading: false,
        cardVisitorData: {
          ...action.payload,
          data: {
            ...action.payload.data,
            records: action.payload.data.records.map((x: any) => {
              return { ...x, type: x.type[0].toUpperCase() + x.type.slice(1) };
            }),
          },
        },
        // cardVisitorData: action.payload,
        cardVisitorError: "",
      };

    case GET_CARD_VISITOR_FAILURE:
      return {
        ...state,
        cardVisitorLoading: false,
        cardVisitorData: {},
        cardVisitorError: action.payload,
      };

    default:
      return state;
  }
};

export { cardVisitorReducer };
