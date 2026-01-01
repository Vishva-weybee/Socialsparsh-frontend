import { connect } from "react-redux";
import React, { useEffect, useState } from "react";
import {
  getBotDetail,
  postChatFlow,
} from "../../../../reducers/botReducers/EditFlow/actions";
import AddChat from "./AddChat";
import CustomizeMessage from "./CustomizeMessage";
import EditFlow from "./EditFlow";
import { useNavigate, useParams } from "react-router-dom";
import { fetchTestFlow } from "../../../../reducers/botReducers/TestFlow/testFlowAction";
import { Title } from "../../../commomComponent/common/Title";
import { CANCEL, COPYING, DELETING, SAVING } from "../../../../helpers/GlobalConstants";
import {
  errorMessageValidation,
  imageOrFileValidation,
  linkValidation,
  questionValidation,
  singleChoiceValidation,
} from "./helper/validateChatComponent";
import { CanvasModal } from "./EditBotMobileModal/CanvasModal";
import {
  showToastMessageSuccess,
  useScreenWidth,
} from "../../../../helpers/helperFunction";
import {
  adminRelativePath,
  botRelativePath,
} from "../../../../helpers/relativePath";
import {
  BOT_EDIT,
  INSTALLATION,
  MY_BOT,
} from "../../../../helpers/RoutesConstant";
import { emptyState } from "../../../../reducers/socialReducers/emptyState/emptyState";
import { EMPTY_CHAT_FLOW } from "../../../../reducers/botReducers/actionTypes";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import { copyBotToNew } from "@src/app/reducers/botReducers/NewBot/newBotAction";
import { deleteVisitorByBot } from "@src/app/reducers/botReducers/GetVisitor/visitorAction";

export interface canvasProps {
  isAdmin?: boolean;
  chatFlow: [any];
  postFlow: any;
  botDetail: any;
  getBot: any;
  getTestFlow: any;
  botName: string;
  emptyStateDispatch: Function;
  loading: boolean;
  copyBot: Function;
  deleteBotVisitor : Function;
  newBotLoading: boolean;
  newBotData: any;
  newBotError: any;
  visitorLoading: boolean;
}

interface customeMessageInvalidMessageInterFace {
  componentTypeId: number;
  frontendId: string;
  isValid: boolean;
  message: string;
  invalidOptionArray?: [];
}

const Canvas: React.FC<canvasProps> = ({
  chatFlow,
  postFlow,
  botDetail,
  getBot,
  getTestFlow,
  botName,
  emptyStateDispatch,
  loading,
  copyBot,
  deleteBotVisitor,
  newBotLoading,
  visitorLoading,
  newBotData,
  newBotError,
}) => {
  const isAdmin = localStorage.getItem("role") === "Admin";
  const params = useParams();
  const navigate = useNavigate();

  const [loc, setLoc] = useState(params.botId ? params.botId : "");
  const screenWidth = useScreenWidth();

  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [compoId, setCompoId] = useState(null as any);
  const [isChangesSaved, setIsChangesSaved] = useState(true);
  const [isValueChanged, setIsValueChanged] = useState(false);
  const [customeMessageIsValid, setCustomeMessageIsValid] =
    useState<customeMessageInvalidMessageInterFace>();

  const [isAddChat, setIsAddChat] = useState<boolean>(false);
  const [isCustomize, setIsCustomize] = useState<boolean>(false);
  const [isEditable, setIsEditable] = useState<boolean>(true);
  const [isLimitExceeded, setIsLimitExceeded] = useState<boolean>(false);

  useEffect(() => {
    if (!params.botId) return;
    getBot(params.botId);
  }, [params.botId]);

  useEffect(() => {
    return () => {
      emptyStateDispatch(EMPTY_CHAT_FLOW, []);
    };
  }, []);

  useEffect(() => {
    // for desktop view set first message as selected/default
    if (screenWidth > 991 && !compoId) {
      if (chatFlow.length > 0) {
        setCompoId(chatFlow[0]?.frontendId);
        setIsCustom(true);
      }
    }
  }, [screenWidth, chatFlow]);

  const botIsUpdated = () => {
    setIsValueChanged(true);
  };

  const validateCustomeChatComponent = (chat: any) => {
    const props = {
      chat: chat,
      setCustomeMessageIsValid,
      setCompoId,
      setIsCustom,
    };

    switch (chat.componentTypeId) {
      case 1:
        return questionValidation(props);
      case 2:
        return questionValidation(props) && errorMessageValidation(props);
      case 3:
        return questionValidation(props) && errorMessageValidation(props);
      case 4:
        return questionValidation(props) && errorMessageValidation(props);
      case 6:
        return questionValidation(props);
      case 7:
        return questionValidation(props) && errorMessageValidation(props);
      case 5:
        const validateSingaleChoiceQuestion = questionValidation(props);
        if (validateSingaleChoiceQuestion) {
          return singleChoiceValidation(props);
        }
        return validateSingaleChoiceQuestion;
      case 8:
      case 9:
        const validateImageOrFileQuestion = questionValidation(props);
        if (validateImageOrFileQuestion) {
          return imageOrFileValidation(props);
        }
        return validateImageOrFileQuestion;
      case 10:
        const validateLinkQuestion = questionValidation(props);
        if (validateLinkQuestion) {
          return linkValidation(props);
        }
        return validateLinkQuestion;
      default:
        setCustomeMessageIsValid(undefined);
        return false;
    }
  };

  const isValidateChatFlow = () => {
    return chatFlow.every((chat) => validateCustomeChatComponent(chat));
  };

  const changedUpdatedBot = () => {
    const icon = botDetail && botDetail.avatar.split("/");
    const updatedBot = {
      ...botDetail,
      questions: chatFlow,
      avatar: `/${icon[icon.length - 1]}`,
    };
    const changeBotFlow = {
      ...updatedBot,
      questions: updatedBot.questions.map((chat: any) => {
        const question = chat.question.trim();
        const options = chat.options.map((option: any) => {
          return { ...option, value: option.value.trim() };
        });
        const links = chat.links.map((link: any) => {
          return {
            ...link,
            linkTitle: link.linkTitle.trim(),
            linkUrl: link.linkUrl.trim(),
          };
        });
        const errorMessage = chat.errorMessage
          ? chat.errorMessage.trim()
          : chat.errorMessage;
        const flowTriggers = chat.flowTriggers || [];
        const chatModified = {
          ...chat,
          question,
          options,
          links,
          errorMessage,
          flowTriggers,
        };
        return {
          ...chatModified,
          imageOrFilePath: null,
        };
      }),
    };
    return changeBotFlow;
  };

  const handleSaveChanges = () => {
    if (!isValidateChatFlow()) {
      setIsCustomize(true);
      setIsValueChanged(true);
      return;
    }

    if (botDetail?.visitorCount > 0) {
      setIsEditable(false);
      return;
    }

    setIsChangesSaved(false);

    postFlow(changedUpdatedBot(), (data: any) => {
      setIsChangesSaved(true);
      setIsCustom(false);
      setCompoId(null);
      setIsValueChanged(false);
      getBot(data.id);
    });
  };

  const handleTestFlow = (loc: any) => {
    setLoc(loc);
    getTestFlow(loc);
  };

  const handleDeploy = () => {
    if (botDetail.id) {
      if (isAdmin) {
        navigate(
          adminRelativePath(`manage/bot/${INSTALLATION}/${botDetail.id}`),
          {
            state: { botId: botDetail.id },
          }
        );
      } else {
        navigate(botRelativePath(`${INSTALLATION}/${botDetail.id}`), {
          state: { botId: botDetail.id },
        });
      }
    }
  };

  const cancelAddChat = () => setIsAddChat(false);
  const confirmAddChat = () => setIsAddChat(false);

  const cancelCustomize = () => setIsCustomize(false);
  const confirmCustomize = () => {
    setIsCustomize(false);
    setIsAddChat(false);
  };

  const handleCopy = () => {
    const theBot = changedUpdatedBot();
    var questions = theBot.questions;
    copyBot(params.botId, questions, (result: any) => {
      navigate(`/bot/${BOT_EDIT}/${result.data}`);
      setIsEditable(true);
      setIsValueChanged(false);
      showToastMessageSuccess(
        "Copy of your bot is created with the new changes. Now you can deploy this bot"
      );
    } ,
    (err: any) => {
      if (err.response.data.error.errorCode == 402) {
        setIsEditable(true);
        setIsLimitExceeded(true);
      }
    }
  );
  };

  const handleDeleteResponse = ()=>{
    deleteBotVisitor((Number(params.botId)) , ()=>{
      setIsEditable(true);
      setIsLimitExceeded(false);
      if (!isValidateChatFlow()) {
        setIsCustomize(true);
        setIsValueChanged(true);
        return;
      }
      setIsChangesSaved(false);
      postFlow(changedUpdatedBot(), (data: any) => {
        setIsChangesSaved(true);
        setIsCustom(false);
        setCompoId(null);
        setIsValueChanged(false);
        getBot(data.id);
      });
    } , (err : any)=>{
      showToastMessageSuccess(err.response.data.error.errorMessage || "Error in deleting User Responses");
    })
  }

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <>
      <div className="app-container pt-3 pt-lg-0">
        <FixedHeader>
          <Title
            titleName={botName ? botName : "-"}
            breadcrumbClass="d-none"
            backbtnClass="d-block"
            path={isAdmin ? null : botRelativePath(MY_BOT)}
          >
            <div className="d-flex align-items-center">
              <div className="d-flex justify-content-end flex-stack gap-2">
                {isValueChanged ? (
                  <button
                    className="btn btn-sm btn-primary border"
                    onClick={() => handleSaveChanges()}
                    disabled={!isChangesSaved}
                  >
                    {isChangesSaved ? "Save" : SAVING}
                  </button>
                ) : (
                  <>
                    <button
                      className="btn btn-sm btn-primary border"
                      id="kt_bot_drawer_chat_toggle"
                      onClick={() => handleTestFlow(loc)}
                    >
                      Test
                    </button>
                    <button
                      className="btn btn-sm btn-primary border"
                      onClick={() => handleDeploy()}
                      disabled={isValueChanged}
                    >
                      Deploy
                    </button>
                  </>
                )}
              </div>
            </div>
          </Title>
        </FixedHeader>
        <div className="canvas mt-0">
          <div className="canvas-main-body">
            <div className="add-chat-desktop">
              <AddChat
                botIsUpdated={botIsUpdated}
                setCompoId={setCompoId}
                setIsCustom={setIsCustom}
                setIsCustomize={setIsCustomize}
              />
            </div>
            <div className="edit-flow">
              <EditFlow
                botIsUpdated={botIsUpdated}
                setIsCustom={setIsCustom}
                setCompoId={setCompoId}
                compoId={compoId}
                setIsBotEdit={setIsAddChat}
                setIsCustomize={setIsCustomize}
              />
            </div>
            <div className="customize-msg-desktop">
              <CustomizeMessage
                botIsUpdated={botIsUpdated}
                setCustomeMessageIsValid={setCustomeMessageIsValid}
                customeMessageIsValid={customeMessageIsValid}
                botId={loc}
                isCustom={isCustom}
                compoId={compoId}
                setCompoId={setCompoId}
                isValueChanged={isValueChanged}
                setIsValueChanged={setIsValueChanged}
              />
            </div>
          </div>
          {/* Add Chat & Customize Message MODAL for mobile view only*/}
          {screenWidth < 991 && (
            <>
              <CanvasModal
                confirmBtn="Ok"
                cancelFun={cancelAddChat}
                confirmFun={confirmAddChat}
                show={isAddChat}
                onHide={cancelAddChat}
              >
                <AddChat
                  botIsUpdated={botIsUpdated}
                  setCompoId={setCompoId}
                  setIsCustom={setIsCustom}
                  setIsCustomize={setIsCustomize}
                  className="mobile-modal-wrapper"
                />
              </CanvasModal>
              <CanvasModal
                confirmBtn="Ok"
                confirmFun={confirmCustomize}
                show={isCustomize}
                onHide={cancelCustomize}
              >
                <CustomizeMessage
                  botIsUpdated={botIsUpdated}
                  setCustomeMessageIsValid={setCustomeMessageIsValid}
                  customeMessageIsValid={customeMessageIsValid}
                  botId={loc}
                  isCustom={isCustom}
                  compoId={compoId}
                  setCompoId={setCompoId}
                  isValueChanged={isValueChanged}
                  setIsValueChanged={setIsValueChanged}
                  cancelFun={cancelCustomize}
                />
              </CanvasModal>
            </>
          )}
        </div>
      </div>
      <AlertModal
        alertTitle="Choose an Action: Create Copy or Save Changes"
        alertType=""
        alertBody="This ChatBot already contains customer responses. To proceed, you can either Create a Copy of the ChatBot or Save the changes, but saving will delete all existing responses."
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        show={!isEditable}
        onHide={() => setIsEditable(true)}
        confirmBtn={newBotLoading ? COPYING : "Create Copy"}
        confirmFun={() => handleCopy()}
        cancelBtn={CANCEL}
        cancelFun={() => setIsEditable(true)}
        deleteBtn={visitorLoading ? DELETING : "Delete Responses & Save Changes"}
        deleteFun={() => handleDeleteResponse()}
      />
      <AlertModal
          alertType=""
          titleClass="head3 m-0"
          descClass="text5 m-0"
          align="start p-0"
          alertTitle="Limit exceeded"
          alertBody="Kindly contact administrator"
          confirmBtn="Ok"
          confirmFun={() => setIsLimitExceeded(false)}
          show={isLimitExceeded}
          onHide={() => setIsLimitExceeded(false)}
      />
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    apiFlowData: state.chatFlowReducer.chatFlowFromAPI,
    chatFlow: state.chatFlowReducer.chatFlow,
    botDetail: state.chatFlowReducer.botDetail,
    loading: state.chatFlowReducer.loading,
    botTestFlow: state.testFlowReducer.botTestFlow,
    botName: state.chatFlowReducer.botName,

    newBotLoading: state.newBotReducer.loading,
    newBotData: state.newBotReducer.newBotData,
    newBotError: state.newBotReducer.error,
    visitorLoading : state.visitorReducer.loading
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    postFlow: (data: any, callback?: any) =>
      dispatch(postChatFlow(data, callback)),
    getBot: (id: any) => dispatch(getBotDetail(id)),
    getTestFlow: (id: any) => dispatch(fetchTestFlow(id)),
    emptyStateDispatch: (type: any, message: any) =>
      dispatch(emptyState(type, message)),
    copyBot: (id: number, data: any, callBack?: Function, errCallBack?: Function) =>
      dispatch(copyBotToNew(id, data, callBack , errCallBack && errCallBack)),

    deleteBotVisitor : (botId: number , callBack? : Function , errCallBack? : Function) => 
      dispatch(deleteVisitorByBot(botId , callBack , errCallBack && errCallBack)),
  };
};

const connectEditFlow = connect(mapStateToProps, mapDispatchToProps)(Canvas);
export default connectEditFlow;
