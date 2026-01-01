import { addCardDataReducer } from "../cardReducers/AddCardData/addCardDataReducer";
import { cardListReducer } from "./ViewCardData/cardListReducer";
import { getCardDataReducer } from "./ViewCardData/getCardDataReducer";
import { addPDFReducer } from "./AddPDFData/addPDFReducer";
import { generateLinkReducer } from "./generateLinkReducer";
import { cardWithLinkReducer } from "./cardWithLinkReducer";
import { cardVisitorReducer } from "./cardVisitorsReducer";
import { getCardPdfDataReducer } from "./ViewCardData/getCardPdfDataReducer";
export default {
  addCardDataReducer,
  cardListReducer,
  getCardDataReducer,
  getCardPdfDataReducer,
  addPDFReducer,
  generateLinkReducer,
  cardWithLinkReducer,
  cardVisitorReducer,
};
