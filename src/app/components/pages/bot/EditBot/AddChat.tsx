import React, { useEffect } from "react";
import { connect } from "react-redux";
import {
  addToChatFlow,
  fetchChatComponent,
} from "../../../../reducers/botReducers/EditFlow/actions";
import ChatButton from "../ChatComponents/ChatButton";
import uuid from "react-uuid";
import Loader from "../../../commomComponent/common/Loader";
import ErrorMessage from "../../../../helpers/ErrorMessage";

export interface AddChatProps {
  chatButtons: [];
  getChatButton: any;
  loading: boolean;
  addMessageToChatFlow: any;
  chatFlow: any;
  botId: any;
  chatFlowError: string;
  chatComponentError: string;
  setCompoId: any;
  setIsCustom: any;
  botIsUpdated: Function;
  setIsCustomize: Function;
  className?: string;
  flowLoading: boolean;
}

const AddChat: React.FC<AddChatProps> = ({
  chatButtons,
  getChatButton,
  loading,
  addMessageToChatFlow,
  chatFlow,
  botId,
  chatFlowError,
  chatComponentError,
  setCompoId,
  setIsCustom,
  botIsUpdated,
  setIsCustomize,
  className = "",
  flowLoading,
}) => {
  useEffect(() => {
    getChatButton();
  }, []);

  return (
    // <div className="add-chat-container col-sm card">
    <div className={`add-chat-container card m-0 ${className}`}>
      {/* <div className="card-header mt-5 pt-5"> */}
      <div className="card-header px-md-8 px-4">
        <div className="card-title">Add Chat Components</div>
      </div>
      {/* <div className=" card-body"> */}
      <div className="card chat-components p-md-5 p-4">
        {loading ? (
          <div className="w-100  m-auto">
            <Loader />
          </div>
        ) : chatComponentError ? (
          <ErrorMessage err={chatComponentError} />
        ) : (
          <div className="add-chat-wrapper row">
            {chatButtons?.map((chat: any, index: any) => {
              return (
                <div className="col-12 mb-3" key={index}>
                  <button
                    disabled={flowLoading}
                    className="btn w-100  p-0"
                    onClick={() => {
                      const uniqueId = uuid();
                      addMessageToChatFlow({
                        chatBotId: botId,
                        question: chat?.defaultQuestion,
                        frontendId: uniqueId,
                        target: "0",
                        sequence: chatFlow?.length + 1,
                        options: [],
                        componentTypeId: chat.id,
                        imageOrFilePath: null,
                        links: [],
                        isLeadMessage: false,
                        errorMessage: chat?.errorMessage,
                        flowTriggers: [],
                      });
                      setCompoId(uniqueId); // set the target component to newely added chat component
                      setIsCustom(true);
                      botIsUpdated();
                      setIsCustomize(true); // open customize message modal
                    }}
                  >
                    <ChatButton content={chat?.label} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.ChatComponentReducer.loading,
    chatButtons: state.ChatComponentReducer.chatButtons,
    chatComponentError: state.ChatComponentReducer.errorMessage,
    chatFlowError: state.chatFlowReducer.errorMessage,
    chatFlow: state.chatFlowReducer.chatFlow,
    botId: state.chatFlowReducer.botId,

    flowLoading: state.chatFlowReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getChatButton: () => dispatch(fetchChatComponent()),
    addMessageToChatFlow: (chat: any) => dispatch(addToChatFlow(chat)),
  };
};

const connectEditFlow = connect(mapStateToProps, mapDispatchToProps)(AddChat);
export default connectEditFlow;
