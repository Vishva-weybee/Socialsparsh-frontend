import React, { useState } from "react";
import { ImageChatComponent } from "../../ChatComponents/ImageChatComponent";
import GetFieldInvalidMessage from "./GetFieldInvalidMessage";
import { useDispatch } from "react-redux";
import { Dispatch } from "redux";
import {
  uploadImageFileAction,
  uploadImageInBotFlowAction,
} from "../../../../../reducers/botReducers/EditFlow/actions";

const ImageOption = (props: any) => {
  const {
    targetComponent,
    setIsValueChanged,
    customeMessageIsValid,
    setCustomeMessageIsValid,
    botIsUpdated,
  } = props;

  const [uploadedFileName, setUploadedFileName] = useState({
    name: "No File Choosen",
  });

  const dispatch: Dispatch<any> = useDispatch();

  const onChangeImageFun = async (event: any) => {
    setIsValueChanged(true);
    if (event.target.files[0]) {
      setUploadedFileName({ name: event.target.files[0].name });
    }

    const formData = new FormData();
    formData.append("ImageOrFilePath", event.target.files[0]);
    formData.append("FrontendId", String(targetComponent.frontendId));

    dispatch(uploadImageFileAction(formData));
    dispatch(
      uploadImageInBotFlowAction(
        targetComponent.frontendId,
        event.target.files[0]
          ? event.target.files[0]
          : targetComponent?.imageOrFilePath
      )
    );
    botIsUpdated();
  };

  return (
    <>
      <div className="d-flex justify-content-center align-items-center border border-dashed border-primary bg-light-primary p-5 rounded ">
        <ImageChatComponent
          disabled={false}
          onChangeFun={onChangeImageFun}
          targetComponent={targetComponent}
          setCustomeMessageIsValid={setCustomeMessageIsValid}
        />
      </div>
      <GetFieldInvalidMessage
        targetComponent={
          targetComponent?.question.length > 0 && targetComponent
        }
        customeMessageIsValid={customeMessageIsValid}
      />
    </>
  );
};

export default ImageOption;
