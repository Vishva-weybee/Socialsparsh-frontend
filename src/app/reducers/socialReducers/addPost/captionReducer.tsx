const initialState = {
  formValues: null,
};

const captionReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case "STORE_CAPTION":
      return {
        ...state,
        formValues: action.payload,
      };
    default:
      return state;
  }
};

export { captionReducer };
