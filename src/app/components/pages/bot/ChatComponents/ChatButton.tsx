import React from "react";
import emailIcon from "../../../../assets/icons/bot/Email.png";
import testQuestionIcon from "../../../../assets/icons/bot/Text Question.png";
import singleChoiceIcon from "../../../../assets/icons/bot/Single Choice.png";
import phoneNumberIcon from "../../../../assets/icons/bot/Phone Number.png";
import numberIcon from "../../../../assets/icons/bot/Number.png";
import nameIcon from "../../../../assets/icons/bot/Name.png";
import messagaeIcon from "../../../../assets/icons/bot/Message.png";
import linkIcon from "../../../../assets/icons/bot/Link.png";
import imageIcon from "../../../../assets/icons/bot/Image.png";
import fileIcon from "../../../../assets/icons/bot/File.png";
import apiIcon from "../../../../assets/icons/bot/api.png";

export interface ChatButtonProps {
  content: string;
}

const getChatComponentIcon = (content: string) => {
  switch (content) {
    case "Message":
      return messagaeIcon;

    case "Name":
      return nameIcon;
    // return "https://cdn-icons-png.flaticon.com/32/6785/6785365.png";

    case "Phone number":
      return phoneNumberIcon;
    // return "https://cdn-icons-png.flaticon.com/32/3059/3059590.png";

    case "Email":
      return emailIcon;
    // return "https://cdn-icons-png.flaticon.com/32/3178/3178283.png";

    case "Single Choice":
      return singleChoiceIcon;
    // return "https://cdn-icons-png.flaticon.com/32/4047/4047250.png";

    case "Text question":
      return testQuestionIcon;
    // return "https://cdn-icons-png.flaticon.com/32/3464/3464867.png";

    case "Number":
      return numberIcon;
    // return "https://cdn-icons-png.flaticon.com/32/709/709337.png";

    case "Image":
      return imageIcon;
    // return "https://cdn-icons-png.flaticon.com/32/6631/6631821.png";

    case "File":
      return fileIcon;
    // return "https://cdn-icons-png.flaticon.com/32/9776/9776836.png";

    case "Link":
      return linkIcon;
    // return "https://cdn-icons-png.flaticon.com/32/2696/2696513.png";

    case "Api":
      return apiIcon;
  }
};

const ChatButton: React.FC<ChatButtonProps> = ({ content }) => {
  return (
    <>
      {/* <a className="btn btn-light-dark">{content}</a> */}
      <div className="btn border bg-hover-light-secondary rounded text-capitalize d-flex align-item-center w-100  text-start gap-5">
        <img width={30} src={getChatComponentIcon(content)} />
        <span style={{ lineHeight: "30px" }}>{content}</span>
      </div>
    </>
  );
};

export default ChatButton;
