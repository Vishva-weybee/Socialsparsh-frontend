import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "redux";
import { deleteLinkFromFlow, updateLinkTitleInFlow, updateLinkUrlInFlow } from "../../../../../../reducers/botReducers/EditFlow/actions";

export interface Props {
  oneLink: any;
  compoId: any;
  invalidMessage: any;
  botIsUpdated: Function;
}

export const LinkChatComponent: React.FC<Props> = ({ oneLink, compoId, invalidMessage, botIsUpdated }) => {

  const [link, setLink] = useState({ linkTitle: oneLink.linkTitle, linkUrl: oneLink.linkUrl });
  const linkID = useMemo(() => oneLink?.id ? oneLink?.id : oneLink?.LinkNo, [oneLink]);
  const [invalidUrl, setInvalidUrl] = useState(false);

  const dispatch: Dispatch<any> = useDispatch();

  useEffect(() => {
    if (invalidMessage && invalidMessage.length > 0) {

      setInvalidUrl(true);
    }
  }, [invalidMessage])

  useEffect(() => {
    setLink({ linkTitle: oneLink.linkTitle, linkUrl: oneLink.linkUrl });
  }, [oneLink]);

  const handleTitle = (e: any) => {

    dispatch(updateLinkTitleInFlow(compoId, linkID, e.target.value));

    setLink({ ...link, linkTitle: e.target.value });
    botIsUpdated();
  };

  function isValidUrl(url: string) {
    try {
      new URL(url);
      return true;
    } catch (err) {
      return false;
    }
  }

  const handleURL = (e: any) => {

    dispatch(updateLinkUrlInFlow(compoId, linkID, e.target.value));

    setLink({ ...link, linkUrl: e.target.value });
    botIsUpdated();
    if (isValidUrl(e.target.value)) {
      setInvalidUrl(false);
    } else {
      setInvalidUrl(true);
    }
  };

  const handleDeleteLink = (linkId: any) => {
    dispatch(deleteLinkFromFlow(compoId, linkId));
    botIsUpdated();
  };

  return (
    <div className="link-chat-component d-flex">
      <div className="w-100">
        <div className="mb-5">
          <label className="custom-label d-block fs-6 fw-bold text-gray-500 mb-1">Link Title</label>
          <div className="d-flex justify-content-between align-items-center">
            <input
              type="text"
              className="form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100 input-focus-border-line"
              value={link.linkTitle}
              onChange={(e: any) => handleTitle(e)}
            />
          </div>
        </div>
        <div className="mb-5">
          <label className="custom-label d-block fs-6 fw-bold text-gray-500 mb-1">Link URL</label>
          <input
            type="text"
            className="form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100 input-focus-border-line"
            value={link.linkUrl}
            onChange={(e: any) => handleURL(e)}
          />
          {
            invalidUrl &&
            <span className="text-danger p-1">{invalidMessage}</span>
          }
        </div>
      </div>
      <div className="my-auto">
        <button
          className="border border-1 border-danger rounded-circle btn btn-sm btn-light-danger m-1 p-0 px-1"
          onClick={() => handleDeleteLink(linkID)}
        >
          <i className="fa-solid fa-close p-0 m-3"></i>
        </button>
      </div>
    </div>
  );
};
