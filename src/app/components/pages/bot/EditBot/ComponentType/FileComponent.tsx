import React, { useEffect, useRef, useState } from 'react'
import GetFieldInvalidMessage from './GetFieldInvalidMessage'
import { uploadImageFileAction, uploadImageInBotFlowAction } from '../../../../../reducers/botReducers/EditFlow/actions';
import { Dispatch } from 'redux';
import { useDispatch } from 'react-redux';

const FileOption = (props: any) => {
  const { targetComponent, customeMessageIsValid, setCustomeMessageIsValid, botIsUpdated } = props
  const [isNotValidFile, setIsNotValidFile] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState({ name: "No File Choosen" });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // useEffect(() => {
  //   setIsNotValidFile(!isNotValidFile);
  // },[targetComponent])
  const dispatch: Dispatch<any> = useDispatch();

  useEffect(() => {
    if (targetComponent && targetComponent?.componentTypeId == 9 && fileInputRef.current) {
      if (!targetComponent.imageOrFilePath) {
        fileInputRef.current.value = "";
        setUploadedFileName({ name: "No File Choosen" });
      } else {
        setUploadedFileName({ name: targetComponent.imageOrFileName });
      }
    }
  }, [targetComponent]);

  const onChangeImageFun = async (event: any) => {
    setIsNotValidFile(true);
    if (event.target.files[0]) {
      setUploadedFileName({ name: event.target.files[0].name });
    }

    const formData = new FormData();
    formData.append("ImageOrFilePath", event.target.files[0]);
    formData.append("FrontendId", String(targetComponent.frontendId));
    // uploadImageToBot(formData);
    dispatch(uploadImageFileAction(formData));
    dispatch(uploadImageInBotFlowAction(targetComponent.frontendId, event.target.files[0] ? event.target.files[0] : targetComponent?.imageOrFilePath));
    botIsUpdated();
    // uploadImageInBotFlow();
    // , event.target.files[0] ? formData : targetComponent?.imageOrFilePath
  };

  const handleFileChange = (e: any) => {
    const file = e.currentTarget.files[0];
    const allowedExtensions = /(\.pdf)$/i;

    if (!allowedExtensions.exec(file.name)) {
      // setIsNotValidFile(true);
      setCustomeMessageIsValid({
        componentTypeId: targetComponent.componentTypeId,
        frontendId: targetComponent.frontendId,
        isValid: false,
        message: "Not Valid Image Format"
      })
      return;
    } else {
      setCustomeMessageIsValid(undefined)
      // setIsNotValidFile(false);
    }
    onChangeImageFun && onChangeImageFun(e)
  }

  return (
    <>
      <div
        className="d-flex justify-content-center align-items-center border border-dashed border-primary bg-light-primary p-5  rounded"
        key={targetComponent.frontendId}
      >
        <input
          className="form-control original-file-upload"
          type="file"
          id="formFile"
          ref={fileInputRef}
          accept=".pdf"
          value={undefined}
          onChange={handleFileChange}
        />
        <div className="d-flex w-100 upload-file-wrapper rounded-3 fs-6 overflow-hidden">
          <label className="upload-file-button-name p-4" onClick={() => fileInputRef.current?.click()}>
            Choose File
          </label>
          <input
            className="form-control input-file-type-name d-flex justify-content-center align-items-center bg-white"
            value={uploadedFileName?.name}
            onClick={() => fileInputRef.current?.click()}
            placeholder="Choose file"
          />
          {/* .get("ImageOrFilePath") */}
        </div>
      </div>
      {/* {isNotValidFile && 
        <div className="p-1">
          <span className='text-danger p1'>Not Valid Image Format</span>
        </div>
      } */}
      <GetFieldInvalidMessage targetComponent={(targetComponent?.question.length > 0) && targetComponent} customeMessageIsValid={customeMessageIsValid} />
    </>
  )
}

export default FileOption
