import { IDeleteUser } from "@app/reducers/deleteUserAccReducer/deleteUserReducer";
import { ICampaign } from "../reducers/campaignReducers/campaignReducer";
import { ICardVisitor } from "../reducers/cardReducers/cardVisitorsReducer";

export type storeInterface = {
  deleteUserReducer: IDeleteUser;
  campaignReducer: ICampaign;
  cardVisitorReducer: ICardVisitor;
};
