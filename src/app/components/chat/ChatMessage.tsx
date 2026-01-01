import { KTSVG } from "@src/_metronic/helpers/components/KTSVG";
import { generateMessage } from "@src/app/helpers/chat";
import { Messages } from "@src/app/services/admin/chat";
import moment from "moment";
import React from "react";

type Props = {
  data: Messages;
  companyLogo: string;
  companyName: string;
};

const Avatar = ({ avatar, alt }: { avatar?: string; alt?: string }) => (
  <div className="symbol  symbol-35px symbol-circle ">
    {avatar ? (
      <img alt="Pic" src={avatar} />
    ) : (
      <span className="symbol-label  bg-light-danger text-danger fs-6 fw-bolder ">
        {alt}
      </span>
    )}
  </div>
);

const UserName = ({ name }: { name: string }) => {
  return (
    <a href="#" className="fs-5 fw-bold text-gray-900 text-hover-primary m-2">
      {name}
    </a>
  );
};

const ToAgo = ({ time }: { time: string }) => (
  <span className="text-muted fs-7 mb-1">{moment(time).fromNow()}</span>
);

const ChatMessage = ({ data, companyLogo, companyName }: Props) => {
  const isYou = data.isBusinessMessage;
  const message = generateMessage(data);

  return (
    <div
      className={`d-flex ${
        isYou ? "justify-content-end" : "justify-content-start"
      } mb-10 `}
    >
      <div
        className={`d-flex flex-column ${
          isYou ? "align-items-end" : "align-items-start"
        }`}
      >
        {isYou ? (
          <div className={`d-flex align-items-center mb-2`}>
            <div className={`me-1`}>
              <ToAgo time={data.time} />
              <UserName name={companyName} />
            </div>
            <Avatar avatar={undefined} alt={"A"} />
          </div>
        ) : (
          <div className="d-flex align-items-center mb-2">
            <Avatar avatar={companyLogo} alt={(companyName && companyName[0]) || "User"} />
            <div className="ms-1">
              <UserName name={companyName} />
              <ToAgo time={data.time} />
            </div>
          </div>
        )}

        <div
          className={`p-5 rounded position-relative ${
            isYou ? "bg-light-primary" : "bg-light-info"
          } text-gray-900 fw-semibold mw-lg-400px`}
          data-kt-element="message-text"
          style={{ whiteSpace: "pre-line" }}
        >
          <div
            dangerouslySetInnerHTML={{
              __html: message.replace(/\*([^*]+)\*/g, "<strong>$1</strong>"),
            }}
          ></div>
          {isYou && (
            <div className="position-absolute bottom-0 end-0 me-2 mb-1 text-muted fs-8">
              {data?.readDate
                ? <KTSVG path="/media/icons/duotune/arrows/arr084.svg" className="svg-icon-2" svgClassName="mh-50px text-success" />
                : data?.deliveredDate
                  ? <KTSVG path="/media/icons/duotune/arrows/arr084.svg" className="svg-icon-2" />
                  : data?.sentDate
                    ? <KTSVG path="/media/icons/duotune/arrows/arr085.svg" className="svg-icon-2" />
                    : <></>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
