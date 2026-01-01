import { UI_IMAGE_FAILURE, UI_IMAGE_REQUEST, UI_IMAGE_SUCCESS } from "../actionTypes";

export interface initialState {
  loading: boolean;
  imagesPath: [];
  error: string;
}

const initialState: initialState = {
  loading: false,
  imagesPath: [],
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const UpcomingEventsReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case UI_IMAGE_REQUEST:
      return {
        loading: true,
        imagesPath: [],
        error: "",
      };

    case UI_IMAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        imagesPath: action.payload,
      };

    case UI_IMAGE_FAILURE:
      return {
        ...state,
        loading: false,
        imagesPath: [],
        error: action.payload,
      };

    default: {
      return state;
    }
  }
};

export { UpcomingEventsReducer };
