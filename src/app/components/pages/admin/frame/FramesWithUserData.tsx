import React, { Fragment, useEffect } from "react";
import { getUsersDataForFrame } from "../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";
import FramePreview from "./FramePreview";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { useParams } from "react-router";
import { frameDataModel } from "./frameHelper";

export interface Props {
  uploadFile: any;
  frameData: frameDataModel;
  fontListData: any;
}

export const FramesWithUserData: React.FC<Props> = ({
  uploadFile,
  frameData,
  fontListData,
}) => {
  const dispatch = useAppDispatch();
  const { userData } = useAppSelector(
    (state) => state.FrameWithUserDataReducer
  );
  const params: any = useParams();

  useEffect(() => {
    dispatch(getUsersDataForFrame(params.id && params.id));
  }, []);

  const getBrandFieldWithCoordinates = (usersData: any, fieldData: any) => {
    const temp = usersData?.map((user: any) => {
      return {
        logo: { ...fieldData.logo, value: user.companyLogo },
        companyName: { ...fieldData.companyName, value: user.companyName },
        email: { ...fieldData.email, value: user.email },
        mobileNumber: { ...fieldData.mobileNumber, value: user.mobileNumber },
        // description: { ...fieldData.description, value: user.aiDesription },
        website: { ...fieldData.website, value: user.website },
        address: {
          ...fieldData.address,
          value: `${user.address1} ${user.address2}`,
        },
      };
    });
    return temp;
  };

  return (
    <div className=" justify-content-center align-items-center flex-column gap-5 sm-grid">
      {getBrandFieldWithCoordinates(userData?.data, frameData)?.map(
        (singleUserFrame: any, index: number) => {
          return (
            <Fragment key={index}>
              <FramePreview
                uploadFile={uploadFile}
                userFrameData={singleUserFrame}
                fontListData={fontListData}
                height={400}
                width={400}
              />
            </Fragment>
          );
        }
      )}
    </div>
  );
};

export default FramesWithUserData;
