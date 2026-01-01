import { useEffect, useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import CopyToClipboard from "react-copy-to-clipboard";

interface Props {
  htmlLink: string;
}

export const GetWebLink = ({ htmlLink }: Props) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  }, [copied]);

  return (
    <div className="card">
      <div className="p-3 border border-gray-400 rounded d-flex align-items-center justify-content-between">
        <span className="text-dark fw-semibold fs-4 text-break">
          {htmlLink}
        </span>

        <OverlayTrigger
          key="copy-to-clipboard"
          placement="top"
          overlay={<Tooltip id="tooltip-copy-to-clipboard">Copy Code</Tooltip>}
        >
          <CopyToClipboard text={htmlLink} onCopy={() => setCopied(true)}>
            <a className="btn btn-sm btn-primary p-3 d-flex justify-content-center align-items-center">
              {copied ? (
                <i className="fa-solid fa-check fs-7 p-0"></i>
              ) : (
                <i className="fa-regular fa-copy fs-7 p-0"></i>
              )}
            </a>
          </CopyToClipboard>
        </OverlayTrigger>
      </div>
    </div>
  );
};
