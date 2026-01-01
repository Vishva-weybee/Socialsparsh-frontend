import {
  GET_BUSINESS_CAT_REQUEST,
  GET_BUSINESS_CAT_FAILURE,
  GET_BUSINESS_CAT_SUCCESS,
  UPDATE_BUSINESS_CAT_SEQUENCE_REQUEST,
  PRODUCT_SEQUENCE_SUCCESS,
  PRODUCT_SEQUENCE_REQUEST,
} from "../actionTypes";

export interface initialStateProps {
  loading: boolean;
  businessCat: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  businessCat: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getBusinessCatReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_BUSINESS_CAT_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_BUSINESS_CAT_SUCCESS:
      return {
        ...state,
        loading: false,
        businessCat: action.payload,
      };
    case GET_BUSINESS_CAT_FAILURE:
      return {
        ...state,
        loading: false,
        businessCat: {},
        error: action.payload,
      };

    case PRODUCT_SEQUENCE_REQUEST:
      //const update =state.businessCat.data.find((u: any) => action.payload[0].categoryId == u.id);
      const sequenceMap:any = {};
      action.payload.forEach((item:any) => {
         sequenceMap[item.id] = item.sequence;
     });
      const updatedBusinessCats = state.businessCat.data.map((obj: any) => {
        if(obj.products.length > 0 && action.payload.some((item:any) => item.id == obj.products[0].id )){
          var latestProducts =obj.products.map((item:any) => {
            return {
              ...item,
              sequence: sequenceMap[item.id]
            };
          });
          return { ...obj, products: latestProducts }; 
        }
        return obj;
      });
      var newCatLists = {
        success: true,
        data: updatedBusinessCats,
        error: {
          errorCode: 0,
        },
      };
      return {
        ...state,
        loading: false,
        businessCat: newCatLists,
      };

    case UPDATE_BUSINESS_CAT_SEQUENCE_REQUEST:
      const updatedBusinessCat = state.businessCat.data.map((obj: any) => {
        const update = action.payload.find((u: any) => u.id === obj.id);
        if (update) {
          return { ...obj, sequence: update.sequence };
        }
        return obj;
      });
      // Sort the updated array by sequence
      updatedBusinessCat.sort((a: any, b: any) => a.sequence - b.sequence);
      var newCatList = {
        success: true,
        data: updatedBusinessCat,
        error: {
          errorCode: 0,
        },
      };
      return {
        ...state,
        loading: false,
        businessCat: newCatList,
      };

    default:
      return state;
  }
};

export { getBusinessCatReducer };
