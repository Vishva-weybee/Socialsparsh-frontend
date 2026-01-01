import React, { MutableRefObject, useEffect, useRef, useState } from "react";
import uuid from "react-uuid";
import { connect } from "react-redux";
import { getNextMessageAction, getTheBot } from "../reducers/actions";
import { ThreeDots } from "react-loader-spinner";
import { useSearchParams } from "react-router-dom";
import Message from "./Message";

interface Props {
  botLoading: boolean;
  getBot: any;
  botName: string;
  botColor: string;
  visitorUId: string;
  botId: any;
  avatar: any;
  questionLoading: boolean;
  question: any;
  getNextMsg: Function;
  previousChat: any;
}

const Bot: React.FC<Props> = ({
  botLoading,
  getBot,
  botName,
  botColor,
  visitorUId,
  botId,
  avatar,
  questionLoading,
  question,
  getNextMsg,
  previousChat,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [message, setMessage] = useState<string>("");
  const [theQuestion, setTheQuestion] = useState<any>();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const [myQuestions, setMyQuestions] = useState<any>([]);

  const messagesEndRef: MutableRefObject<null | HTMLDivElement> = useRef(null);

  useEffect(() => {
    const botId = searchParams.get("id");
    if (!botId) return;
    const localvisitorUid = localStorage.getItem("vuid") || "";
    const localBotId = localStorage.getItem("botId") || "";

    if (localBotId == botId) {
      getBot(botId, localvisitorUid);
    } else {
      localStorage.clear();
      localStorage.setItem("botId", botId);
      getBot(botId);
    }
  }, []);

  useEffect(() => {
    if (question?.data) {
      setTheQuestion(question.data);
      setMyQuestions([
        ...myQuestions,
        {
          ...question?.data,
          isBotMessage: true,
          reply: "",
          sentDate: Date.now(),
        },
      ]);
      callNextMessage(question.data);
    }
  }, [question]);

  useEffect(() => {
    if (previousChat?.length) {
      setMyQuestions([...previousChat]);
      let isValid: boolean =
        previousChat[previousChat?.length - 1].isBotMessage;
      isValid && setTheQuestion(previousChat[previousChat?.length - 1]);
    } else if (visitorUId) {
      getNextMsg(botId, 0, 0, {}, visitorUId);
    }
    localStorage.setItem("vuid", visitorUId);
  }, [visitorUId, previousChat]);

  useEffect(() => {
    scrollToBottom();
  }, [myQuestions]);

  const onEnterPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (message !== "" && message.trim().length > 0) {
      if (e.keyCode === 13 && e.shiftKey === false) {
        e.preventDefault();
        postUserReply(message.trim());
      }
    }
  };

  const handleOptionClick = (msg: any, target: string) => {
    postUserReply(msg.value, (target = target));
  };

  const scrollToBottom = () => {
    messagesEndRef.current &&
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getContrastYIQ = (hexcolor: any) => {
    if (hexcolor?.includes("#")) {
      const splited = hexcolor.split("#")[1];
      var r = parseInt(splited.substr(0, 2), 16);
      var g = parseInt(splited.substr(2, 2), 16);
      var b = parseInt(splited.substr(4, 2), 16);
      var yiq = (r * 299 + g * 587 + b * 114) / 1000;
      return yiq >= 128 ? "black" : "white";
    }
  };

  const GetChatComponentFromId = (props: any) => {
    switch (props.id) {
      case 5:
        return (
          <div className="options-wrapper">
            {
              <>
                {props.message?.options?.map((option: any, index: any) => (
                  <button
                    key={index}
                    className="options-btn"
                    onClick={() => handleOptionClick(option, option.target)}
                  >
                    {option.value}
                  </button>
                ))}
              </>
            }
          </div>
        );
      case 8:
        return (
          <div className="img-wrapper">
            <img src={props.message.imageOrFilePath} />
          </div>
        );
      case 9:
        return (
          <div className="options-wrapper">
            <button className="options-btn">
              <a
                className="link-item-a"
                type="button"
                data-bs-toggle="tooltip"
                title="Open File"
                href={props.message.imageOrFilePath}
                target="_blank"
              >
                <i className="fa-solid fa-paperclip"></i>
                <span className="open-file">Open File</span>
              </a>
            </button>
          </div>
        );
      case 10:
        return (
          <div className="options-wrapper">
            {props.message?.links?.map((link: any, index: any) => (
              <button className="options-btn">
                <a
                  key={index}
                  className="link-item-a"
                  target={"_blank"}
                  href={link?.linkUrl}
                  title={link?.linkUrl}
                >
                  <i className="fa-solid fa-globe"></i>
                  <span className="open-file">{link.linkTitle}</span>
                </a>
              </button>
            ))}
          </div>
        );
      default:
        return <></>;
    }
  };

  const botHeaderStyle = {
    background: botColor
      ? botColor
      : "linear-gradient(90deg, rgba(112,169,255,1) 14%, rgba(106,164,255,1) 28%, rgba(70,198,255,1) 68%, rgba(109,188,255,1) 87%)",
  };

  const botTitleColor = {
    color: botColor ? getContrastYIQ(botColor) : "",
  };

  const userMsgColor = {
    background:
      botColor && botColor.includes("#")
        ? getContrastYIQ(botColor) == "black"
          ? botColor
          : `${botColor}40`
        : "#54b9ff",
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const postUserReply = (msg: string, targetId?: string) => {
    const userMessage = msg;
    const newMessage: any = {
      frontendId: uuid(),
      reply: userMessage,
      sender: "user",
      isBotMessage: false,
    };
    const saveConvo: any = {
      chatBotId: botId,
      questionId: theQuestion?.id,
      questionText: theQuestion?.question,
      reply: userMessage,
      visitorUUId: visitorUId,
    };

    setMyQuestions([...myQuestions, newMessage]);
    if (theQuestion.id) {
      getNextMsg(
        botId,
        theQuestion?.id,
        targetId ? targetId : "0",
        saveConvo,
        visitorUId
      );
    } else {
      localStorage.removeItem("vuid");
      getBot(botId);
    }

    setMessage("");
  };

  const callNextMessage = (question: any) => {
    question?.questionType == "message"
      ? getNextMsg(botId, question?.id, question?.target || "0", {}, visitorUId)
      : focusInput();
  };

  return (
    <div className="main-container">
      <div className="bot-container">
        <div className="bot-inner">
          <div style={botHeaderStyle} className="bot-header">
            <div className="bot-info">
              {botLoading ? (
                <></>
              ) : (
                <>
                  {/* TODO: Bot Icon should be display here */}
                  <div className="bot-img-head">
                    <img
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "contain",
                        borderRadius: "5px",
                        backgroundColor: "white",
                      }}
                      src={avatar}
                    />
                  </div>
                  <div>
                    <p className="name" style={botTitleColor}>
                      {botName}
                    </p>
                    <p className="status" style={botTitleColor}>
                      Active
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* TODO : Bot Action are not implemented ( [1] Refresh chat, [2] start chat again, etc..) */}
            {/* <div className="bot-action">
                                <a className="links"><i className="fa-solid fa-ellipsis-vertical"></i></a>
                                <a className="links"><i className="fa-solid fa-xmark"></i></a>
                            </div> */}
          </div>
          <div className="bot-body">
            {myQuestions.length > 0
              ? myQuestions?.map((ques: any, index: number) => {
                  const msgSender = ques.isBotMessage !== true ? "user" : "bot";
                  return ques.question || ques.reply ? (
                    <div key={index} className="msg-wrapper">
                      <div className={`${msgSender}-message`}>
                        <div className="bot-msg-sender">
                          {msgSender === "bot" && (
                            <img
                              style={{
                                width: "20px",
                                height: "20px",
                                objectFit: "contain",
                                borderRadius: "5px",
                              }}
                              src={avatar}
                            />
                          )}
                          <p className="sender">
                            {msgSender === "bot" ? botName : "You"}
                          </p>
                        </div>
                        <Message
                          msg={msgSender === "bot" ? ques.question : ques.reply}
                          style={userMsgColor}
                        />
                        {msgSender === "bot" ? (
                          <GetChatComponentFromId
                            id={ques.componentTypeId}
                            message={ques}
                          />
                        ) : (
                          <></>
                        )}
                      </div>
                    </div>
                  ) : null;
                })
              : null}
            {questionLoading ? (
              <div>
                <ThreeDots
                  height="50"
                  width="50"
                  radius="9"
                  color="#4fa94d"
                  ariaLabel="three-dots-loading"
                  visible={true}
                />
              </div>
            ) : (
              <></>
            )}
            <div ref={messagesEndRef}></div>
          </div>
          <div className="bot-footer">
            <textarea
              ref={inputRef}
              rows={1}
              placeholder="Type a message.."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={onEnterPress}
              id="string_query"
              name="string_query"
              disabled={theQuestion?.questionType == "single choice"}
            ></textarea>
            <button
              onClick={() =>
                message &&
                message.trim().length > 0 &&
                postUserReply(message.trim())
              }
              className="send-btn"
              disabled={theQuestion?.questionType == "single choice"}
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    botLoading: state.loading,
    botName: state.botName,
    botColor: state.botColor,
    botId: state.botId,
    visitorUId: state.visitorUid,
    avatar: state.avatar,
    previousChat: state.previousChat,
    questionLoading: state.questionLoading,
    question: state.question,
    questionError: state.questionError,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBot: (id: any, visitorUid: any) => dispatch(getTheBot(id, visitorUid)),
    getNextMsg: (
      botId: number,
      questionId: number = 0,
      target: string = "0",
      userReply: any = {},
      visitorId: any
    ) =>
      dispatch(
        getNextMessageAction(botId, questionId, target, userReply, visitorId)
      ),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Bot);
