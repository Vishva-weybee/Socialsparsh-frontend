import { FC } from "react";
import Draggable from "react-draggable";
import { WithChildren } from "../../../../../../../_metronic/helpers";
import {
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { InputFieldModel } from "@src/app/components/pages/admin/frame/frameHelper";
import { campaignTextFields } from "@src/app/components/pages/campaign/campaignHelper";

type props = {
  positionX?: number;
  positionY?: number;
  fieldData?: InputFieldModel | campaignTextFields;
  handleStop: Function;
};

const FrameDraggable: FC<props & WithChildren> = ({
  children,
  handleStop,
  fieldData,
  positionX = 0,
  positionY = 0,
}) => {
  const {
    setValues,
    values,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();
  return (
    <Draggable
      position={{
        x: fieldData ? fieldData.x : positionX,
        y: fieldData ? fieldData.y : positionY,
      }}
      onStop={(e, data) => handleStop(data, setValues, values)}
      bounds="parent"
    >
      {children}
    </Draggable>
  );
};

export default FrameDraggable;
