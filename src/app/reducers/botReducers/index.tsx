import ChatComponentReducer from "./EditFlow/chatComponentReducer";
import chatFlowReducer from "./EditFlow/chatFlowReducer";
import chatReducer from "./EditFlow/chatReducer";
import newBotReducer from "./NewBot/newBotReducer";
import myBotReducer from "./MyBot/myBotReducer";
import botConvoReducer from "./BotConversation/botConvoReducer";
import testFlowReducer from "./TestFlow/testFlowReducer";
import visitorReducer from "./GetVisitor/visitorReducer";
import uploadFileImageReducer from "./EditFlow/uploadFileImageReducer";
import deleteFileImageReducer from "./EditFlow/deleteFileImageReducer";
import registeBotToWhatsApp from "./EditFlow/registeBotToWhatsApp";
import getRegisterWhatsAppBot from "./EditFlow/getRegisterWhatsAppBot";
import deleteRegisterWhatsAppBot from "./EditFlow/deleteRegisterWhatsAppBot";
import getBotDetailsForCreateBot from "./EditFlow/getBotDetailsForCreateBot";
import leadMessageReducer from "./GetVisitor/leadMessageReducer";

export default {
  ChatComponentReducer,
  chatFlowReducer,
  testFlowReducer,
  newBotReducer,
  myBotReducer,
  botConvoReducer,
  chatReducer,
  visitorReducer,
  uploadFileImageReducer,
  deleteFileImageReducer,
  getRegisterWhatsAppBot,
  registeBotToWhatsApp,
  deleteRegisterWhatsAppBot,
  getBotDetailsForCreateBot,
  leadMessageReducer,
};
