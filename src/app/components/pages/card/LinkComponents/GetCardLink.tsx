import { useState } from "react";

interface Props {
  htmlLink: string;
}

export const GetCardLink = ({ htmlLink }: Props) => {
  const [isCopy, setIsCopy] = useState<{ copy: boolean; msg: string }>({
    copy: false,
    msg: "",
  });
  const [isTime, setIsTime] = useState<boolean>(false);

  const copyToClipBoard = async () => {
    try {
      await navigator.clipboard.writeText(htmlLink);
      setIsCopy({ copy: true, msg: "Copied!" });
      setIsTime(true);
      setTimeout(() => {
        setIsTime(false);
      }, 1500);
    } catch (err) {
      setIsCopy({ copy: false, msg: "Failed to copy!" });
    }
  };

  return (
    <div className="p-3 border border-gray-400 rounded d-flex align-items-start justify-content-between">
      <span className="text-dark fw-semibold fs-4 text-break">{htmlLink}</span>
      <a
        className="btn btn-sm btn-primary p-2 d-flex justify-content-center align-items-center"
        data-tooltip={isTime ? "Copied!" : "copy to clipboard"}
        onClick={() => copyToClipBoard()}
      >
        {isTime ? (
          <i className="fa-solid fa-check fs-7 p-0"></i>
        ) : (
          <i className="fa-regular fa-copy fs-7 p-0"></i>
        )}
      </a>
    </div>
  );
};
