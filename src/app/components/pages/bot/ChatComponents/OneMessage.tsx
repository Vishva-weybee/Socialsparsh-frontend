import { ensureHttpPrefix } from "@src/app/helpers/helperFunction";
import { formatMarkdown } from "@src/app/helpers/formatMarkdown";
import clsx from "clsx";

interface PropsModel {
  isBotMessage?: boolean;
  msg: string;
  customWidth?: string;
}

const analyzeString = (msg: string, className: string = "") => {
  const emailRegex = /\S+@\S+\.\S+/g;
  const urlRegex = /(http(s)?:\/\/\S+)|(www\.\S+)/g;

  const emails = msg?.match(emailRegex) || [];
  const urls = msg?.match(urlRegex) || [];

  const replaceEmail = (mainStr: string, subStr: string) => {
    return (
      mainStr.slice(0, mainStr.search(subStr)) +
      `<a href="mailto:${subStr}" class="${className}">${subStr}</a>` +
      mainStr.slice(mainStr.search(subStr) + subStr.length)
    );
  };
  const replaceUrls = (mainStr: string, subStr: string) => {
    return (
      mainStr.slice(0, mainStr.search(subStr)) +
      `<a href="${ensureHttpPrefix(
        subStr
      )}" target="_blank" class="${className}">${subStr}</a>` +
      mainStr.slice(mainStr.search(subStr) + subStr.length)
    );
  };

  return urls.reduce(replaceUrls, emails.reduce(replaceEmail, msg));
};

const OneMessage: React.FC<PropsModel> = ({
  isBotMessage = false,
  msg,
  customWidth,
}) => {
  // ✅ Handle null/undefined msg to prevent errors
  if (!msg || msg === null || msg === undefined) {
    return (
      <div
        className={`cursor-pointer p-3 rounded ${customWidth} ${clsx({
          "text-dark text-start bot-message bg-light-info fs-6": isBotMessage,
          "bg-primary text-white text-start fs-6": !isBotMessage,
          "mw-lg-400px": !customWidth,
        })}`}
      >
        <em className="text-muted">No message content</em>
      </div>
    );
  }

  // Process markdown first, then emails and URLs, THEN convert newlines to <br>
  const withMarkdown = formatMarkdown(msg);
  const processedMsg = analyzeString(
    withMarkdown,
    `text-decoration-underline ${
      isBotMessage ? "text-dark" : "text-white"
    }`
  )?.replaceAll("\n", "<br>") || "";
  
  return (
    <div
      className={`cursor-pointer p-3 rounded ${customWidth} ${clsx({
        "text-dark text-start bot-message bg-light-info fs-6": isBotMessage,
        "bg-primary text-white text-start fs-6": !isBotMessage,
        "mw-lg-400px": !customWidth,
      })}`}
      dangerouslySetInnerHTML={{
        __html: processedMsg,
      }}
    ></div>
  );
};

export default OneMessage;
