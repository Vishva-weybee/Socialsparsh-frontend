import OneMessage from "./OneMessage";

interface botMessage {
  id: number;
  label: string;
  question: string;
  questionType: string;
  inputType: string;
  componentTypeId: number;
  target: any;
}

interface PropsModel {
  botMessage: botMessage;
}

const filterComponents = [1, 8, 9, 10];

const MessageInChat: React.FC<PropsModel> = ({ botMessage }) => {
  return (
    <div className="message-wrapper">
      <div className="d-flex align-items-center">
        <OneMessage msg={botMessage.question} isBotMessage />
        {botMessage.target === "-1" ? (
          <span className="ms-3  badge badge-light-warning">Chat End</span>
        ) : (
          ""
        )}
      </div>
      {!filterComponents.includes(botMessage.componentTypeId) && (
        <div className="user-message text-end mt-4">
          <OneMessage msg="User reply" />
        </div>
      )}
    </div>
  );
};

export default MessageInChat;
