interface PropsModel {
  msg: string;
  style: any;
}

export const ensureHttpPrefix = (url: string) => {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "http://" + url;
  }
  return url;
};

const analyzeString = (msg: string) => {
  const emailRegex = /\S+@\S+\.\S+/g;
  const urlRegex = /(http(s)?:\/\/\S+)|(www\.\S+)/g;

  const emails = msg?.match(emailRegex) || [];
  const urls = msg?.match(urlRegex) || [];

  const replaceEmail = (mainStr: string, subStr: string) => {
    return (
      mainStr.slice(0, mainStr.search(subStr)) +
      `<a href=mailto:${subStr} class="text-decoration-underline">${subStr}</a>` +
      mainStr.slice(mainStr.search(subStr) + subStr.length)
    );
  };
  const replaceUrls = (mainStr: string, subStr: string) => {
    return (
      mainStr.slice(0, mainStr.search(subStr)) +
      `<a href=${ensureHttpPrefix(
        subStr
      )} target="_blank" class="text-decoration-underline">${subStr}</a>` +
      mainStr.slice(mainStr.search(subStr) + subStr.length)
    );
  };

  return urls.reduce(replaceUrls, emails.reduce(replaceEmail, msg));
};

const Message: React.FC<PropsModel> = ({ msg, style }) => {
  return (
    <div
      className="msg"
      dangerouslySetInnerHTML={{
        __html: analyzeString(msg.replaceAll("\n", "<br>")),
      }}
      style={style}
    ></div>
  );
};

export default Message;
