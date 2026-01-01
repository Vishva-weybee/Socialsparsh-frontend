import React, {
  FC,
  useEffect,
  useState,
  useRef,
  MutableRefObject,
  useLayoutEffect,
} from "react";
import clsx from "clsx";
import { connect } from "react-redux";
import uuid from "react-uuid";
import { saveTheUserConversation } from "../../../../reducers/botReducers/BotConversation/botConvoAction";
import { ThreeDots } from "react-loader-spinner";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import { KTSVG } from "../../../../../_metronic/helpers";
import { replaceImage } from "../../../../helpers/helperFunction";
import Loader from "../../../commomComponent/common/Loader";
import OneMessage from "../ChatComponents/OneMessage";

type Props = {
  isDrawer?: boolean;
  botName: string;
  testFlow: any;
  saveConversation: any;
  visitorUId: string;
  botId: number;
  loading: boolean;
  saveConversationError: string;
  testFlowErr: string;
};

const BotChatInner: FC<Props> = ({
  isDrawer = false,
  botName,
  testFlow,
  visitorUId,
  botId,
  loading = false,
  saveConversationError,
  testFlowErr,
  saveConversation,
}) => {
  const messagesEndRef: MutableRefObject<null | HTMLDivElement> = useRef(null);
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState([] as any);
  const [event, setEvent] = useState<any>(null);
  const [keepTargetObject, setKeepTargetObject] = useState<any>({});
  const [botReady, setBotReady] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const delayTime = 1000;

  useEffect(() => {
    if (keepTargetObject) {
      inputRef.current?.focus();
    }
  }, [keepTargetObject]);

  useEffect(() => {
    if (testFlow?.length) {
      const tempArr = testFlow?.find((mes: any) => mes.sequence === 1);
      const bufferMessages = [{ ...tempArr, sender: "bot" }];
      setMessages(bufferMessages);
      setKeepTargetObject(testFlow?.find((mes: any) => mes.sequence === 1));
    }
    return () => {
      setMessages([]);
      setBotReady(false);
    };
  }, [testFlow]);

  useEffect(() => {
    if (event) {
      setMessage("");
      sendBotMessage(keepTargetObject);
    }
  }, [event]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendIt = (target: number) => {
    if (keepTargetObject) {
      if (testFlow[target]) {
        setKeepTargetObject(testFlow[target]);
        scrollToBottom();
        inputRef.current?.focus();
      } else {
        handleEndChat();
      }
    }
  };

  const sendBotMessage = (mes: any) => {
    const target =
      mes.target == "0" || mes.target == ""
        ? mes.sequence
        : mes.nextQuestionIndex;
    let timer;

    if (timer) {
      clearTimeout(timer);
    }

    if (testFlow[target]) {
      setMessages([...messages, { ...testFlow[target], sender: "bot" }]);
      setKeepTargetObject(testFlow[target]);
      setBotReady(false);

      timer = setTimeout(() => {
        setBotReady(true);
        sendIt(target);
      }, delayTime);
    } else {
      timer = setTimeout(() => {
        setBotReady(true);
        sendIt(target);
      }, delayTime);
    }
  };

  const sendUserMessage = (msg: string) => {
    const mailFormat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    // /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    // const mailFormat = /[a - z0 - 9!#$ %& '*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&' * +/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:[A-Z]{2}|com|org|net|gov|mil|biz|info|mobi|name|aero|jobs|museum)\b/;
    const phoneFormat = /^\d{10}$/;
    const onlyNumber = /^\d+$/;
    const onlyString = /[\u0020-\u007e\u00a0-\u00ff\u0152\u0153\u0178]/;

    const userMessage = msg;

    const newMessage: any = {
      frontendId: uuid(),
      question: userMessage,
      sender: "user",
    };

    const saveConvo: any = {
      chatBotId: botId,
      questionId: keepTargetObject.id,
      questionText: keepTargetObject.question,
      reply: userMessage,
      visitorUUId: visitorUId,
    };

    setMessage("");

    const setEventAndMessages = () => {
      setMessages([...messages, newMessage]);
      setEvent([...messages, newMessage]);
      // saveConversation(saveConvo);
    };

    if (keepTargetObject.inputType == "email") {
      if (userMessage.trim().match(mailFormat)) {
        setEventAndMessages();
      } else {
        sendErrorMessage(newMessage);
      }
    } else if (keepTargetObject.inputType == "number") {
      if (keepTargetObject.componentTypeId == 3) {
        if (userMessage.trim().match(phoneFormat)) {
          setEventAndMessages();
        } else {
          sendErrorMessage(newMessage);
        }
      } else {
        if (userMessage.trim().match(onlyNumber)) {
          setEventAndMessages();
        } else {
          sendErrorMessage(newMessage);
        }
      }
    } else if (userMessage.trim().match(onlyString)) {
      setEventAndMessages();
    } else if (keepTargetObject.questionType == "single choice") {
      setEventAndMessages();
    } else {
      sendErrorMessage(newMessage);
    }

    scrollToBottom();
  };

  const sendErrorMessage = (userMessage: any) => {
    const newMessage: any = {
      target: keepTargetObject.frontendId,
      frontendId: uuid(),
      question: keepTargetObject.errorMessage.trim(),
      sender: "bot",
    };

    let timer;

    if (timer) {
      clearTimeout(timer);
    }

    setMessages((messages: any) => [...messages, userMessage]);

    timer = setTimeout(() => {
      setMessages((messages: any) => [...messages, newMessage]);
      inputRef.current?.focus();
    }, 500);
  };

  const onEnterPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (message && message.trim().length > 0) {
      if (e.keyCode === 13 && e.shiftKey === false) {
        e.preventDefault();
        sendUserMessage(message.trim());
        setMessage("");
      }
    }
  };

  const handleOptionClick = (msg: any) => {
    sendUserMessage(msg.value);
    setKeepTargetObject({
      ...keepTargetObject,
      target: msg.target,
      nextQuestionIndex: msg.nextQuestionIndex,
    });
  };

  const handleEndChat = () => {
    setKeepTargetObject(null);
  };

  const scrollToBottom = () => {
    messagesEndRef.current &&
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const questionTypeMessage = (message: any) => {
    let timer;

    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(() => {
      sendBotMessage(message);
    }, delayTime);
  };

  const GetChatComponentFromId = (props: any) => {
    switch (props.id) {
      case 8:
        return (
          <>
            {
              <div className="mt-2 botchat-inner-img-wrapper">
                <img
                  src={props.message.imageOrFilePath}
                  onError={(err: any) => replaceImage(err)}
                />
              </div>
            }
          </>
        );
      case 9:
        return (
          <>
            {
              <div className="mt-2">
                <a
                  className="me-1 text-muted text-hover-primary fs-5 btn btn-muted btn-active-light-primary"
                  type="button"
                  data-bs-toggle="tooltip"
                  title="Open File"
                  href={props.message.imageOrFilePath}
                  target="_blank"
                >
                  <i className="fa-solid fa-paperclip fs-3 me-1"></i>
                  <span>Open File</span>
                </a>
              </div>
            }
          </>
        );
      case 10:
        return (
          <div>
            {
              <div className="options-wrapper mw-lg-400px mw-sm-300px mw-250px">
                {props.message?.links?.map((link: any, index: any) => {
                  return (
                    <a
                      key={index}
                      className="btn btn-outline btn-outline-primary btn-active-light-primary btn-sm fs-5 d-flex justify-content-center align-items-center me-2 mb-1"
                      target={"_blank"}
                      href={link?.linkUrl}
                    >
                      <KTSVG
                        path="/media/icons/duotune/maps/map004.svg"
                        className="svg-icon-2"
                      />
                      {link.linkTitle}
                    </a>
                  );
                })}
              </div>
            }
          </div>
        );
      case 5:
        return (
          <div className="options-wrapper mw-lg-400px mw-sm-300px mw-250px">
            {
              <>
                {props.message?.options?.map((option: any, index: any) => (
                  <button
                    key={index}
                    className="btn btn-outline btn-outline-primary btn-active-light-primary btn-sm me-2 mb-1"
                    onClick={() => handleOptionClick(option)}
                    disabled={
                      keepTargetObject?.frontendId === props.message.frontendId
                        ? false
                        : true
                    }
                  >
                    {option.value}
                  </button>
                ))}
              </>
            }
          </div>
        );

      default:
        return <></>;
    }
  };

  return (
    <div
      className="card-body p-0 botchat-inner"
      id={isDrawer ? "kt_drawer_chat_messenger_body" : "kt_chat_messenger_body"}
    >
      {testFlowErr ? (
        <ErrorMessage err={testFlowErr} />
      ) : (
        <>
          {loading ? (
            <Loader fullScreen />
          ) : (
            <div
              // style={{ height: "86%" }}
              className={clsx("p-md-5 p-2 botchat-inner-inner", {
                "h-300px h-lg-auto": !isDrawer,
              })}
              data-kt-element="messages"
              data-kt-scroll="true"
              data-kt-scroll-activate="{default: false, lg: true}"
              data-kt-scroll-max-height="auto"
              data-kt-scroll-dependencies={
                isDrawer
                  ? "#kt_drawer_chat_messenger_header, #kt_drawer_chat_messenger_footer"
                  : "#kt_header, #kt_app_header, #kt_app_toolbar, #kt_toolbar, #kt_footer, #kt_app_footer, #kt_chat_messenger_header, #kt_chat_messenger_footer"
              }
              data-kt-scroll-wrappers={
                isDrawer
                  ? "#kt_drawer_chat_messenger_body"
                  : "#kt_content, #kt_app_content, #kt_chat_messenger_body"
              }
              data-kt-scroll-offset={isDrawer ? "0px" : "5px"}
            >
              {messages.length
                ? messages?.map((message: any, index: any) => {
                    const state =
                      message.sender === "bot" ? "light-dark" : "primary";
                    const templateAttr = {};
                    if (message.template) {
                      Object.defineProperty(templateAttr, "data-kt-element", {
                        value: `template-${message.type}`,
                      });
                    }
                    const contentClass = `${
                      isDrawer ? "" : "d-flex"
                    } justify-content-${
                      message.sender === "bot" ? "start" : "end"
                    } mb-md-10 mb-5`;
                    return (
                      <div
                        key={`message${index}`}
                        className={clsx("d-flex", contentClass, {
                          "d-none": message.template,
                        })}
                        {...templateAttr}
                      >
                        <div
                          className={clsx(
                            "d-flex flex-column align-items",
                            `align-items-${
                              message.sender === "bot" ? "start" : "end"
                            }`
                          )}
                        >
                          <div className="d-flex align-items-center mb-2">
                            {message.sender === "bot" ? (
                              <>
                                <div className="ms-3">
                                  <a
                                    href="#"
                                    className="fs-5 fw-bolder text-gray-900 text-hover-primary me-1 pe-none"
                                  >
                                    {botName}
                                  </a>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="me-3">
                                  <a
                                    href="#"
                                    className="fs-5 fw-bolder text-gray-900 text-hover-primary ms-1 pe-none"
                                  >
                                    You
                                  </a>
                                </div>
                              </>
                            )}
                          </div>
                          {botReady ||
                          message.sequence === 1 ||
                          keepTargetObject.frontendId !== message.frontendId ? (
                            <>
                              {/* <div
                                className={clsx(
                                  "p-5 rounded",
                                  `bg-${state}`,
                                  `text-${
                                    message.sender == "bot" ? "dark" : "white"
                                  } fw-bold mw-lg-400px mw-sm-300px mw-250px`
                                )}
                                dangerouslySetInnerHTML={{
                                  __html: message?.question,
                                }}
                              ></div> */}
                              <OneMessage
                                msg={message?.question}
                                isBotMessage={message.sender == "bot"}
                                customWidth="mw-lg-400px mw-sm-300px mw-250px"
                              />
                              <GetChatComponentFromId
                                id={message.componentTypeId}
                                message={message}
                              />
                            </>
                          ) : (
                            <ThreeDots
                              height="50"
                              width="50"
                              radius="9"
                              color="#4fa94d"
                              ariaLabel="three-dots-loading"
                              visible={true}
                            />
                          )}
                          <>
                            {message.sender == "bot" &&
                            keepTargetObject?.frontendId ===
                              message.frontendId &&
                            (message.questionType == "message" ||
                              message.questionType == "Message")
                              ? questionTypeMessage(message)
                              : ""}
                          </>
                        </div>
                      </div>
                    );
                  })
                : null}
              <div ref={messagesEndRef}></div>
            </div>
          )}
          <div
            className="card-footer p-md-5 p-2 d-flex justify-content-between w-100 h-70px"
            id={
              isDrawer
                ? "kt_drawer_chat_messenger_footer"
                : "kt_chat_messenger_footer"
            }
          >
            <input
              ref={inputRef}
              className="form-control form-control-flush w-75"
              data-kt-element="input"
              placeholder="Type a message"
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value.trim().length > 0
                    ? e.target.value
                    : e.target.value.trim()
                )
              }
              onKeyDown={onEnterPress}
              disabled={
                keepTargetObject?.questionType == "single choice" ||
                !keepTargetObject?.frontendId
              }
            ></input>
            <div className="d-flex align-self-center">
              <button
                className="btn btn-primary"
                type="button"
                data-kt-element="send"
                onClick={() =>
                  message &&
                  message.trim().length > 0 &&
                  sendUserMessage(message.trim())
                }
                disabled={
                  keepTargetObject?.questionType == "single choice" ||
                  !keepTargetObject?.frontendId
                  // !botReady
                }
              >
                Send
              </button>
            </div>
          </div>
        </>
      )}
      {saveConversationError && <ErrorMessage err={saveConversationError} />}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.testFlowReducer.loading,
    testFlow: state.testFlowReducer.botTestFlow.flow,
    visitorUId: state.testFlowReducer.visitorUId,
    botId: state.chatFlowReducer.botId,

    saveConversationError: state.botConvoReducer.saveConversationErr,
    testFlowErr: state.testFlowReducer.testFlowError,
  };
};

const mapStateToDispatch = (dispatch: any) => {
  return {
    saveConversation: (data: any) => dispatch(saveTheUserConversation(data)),
  };
};

const connectEditFlow = connect(
  mapStateToProps,
  mapStateToDispatch
)(BotChatInner);
export default connectEditFlow;
