import {
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";

import { getCorrectSocialIconImg, platformModal } from "../helper";

export const PreviewSocialMedia = () => {
  const { values }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();
  return (
    <div
      className="d-flex justify-content-center flex-wrap my-5"
      id="pSocialMedia"
    >
      {values?.socialMediaLinks?.length > 0 &&
        values?.socialMediaLinks.map(
          (platform: platformModal, index: number) => {
            return (
              <>
                {!platform.link ? (
                  <div
                    key={index}
                    className="d-flex align-items-center my-2 cursor-pointer"
                  >
                    <img
                      src={`${getCorrectSocialIconImg(platform.type)}`}
                      className="mx-2 h-30px mx-2 pSocialMedia"
                    />
                  </div>
                ) : (
                  <a
                    key={index}
                    href={platform.link}
                    target={"_blank"}
                    className="d-flex align-items-center my-2 "
                  >
                    <img
                      src={`${getCorrectSocialIconImg(platform.type)}`}
                      className="mx-2 h-30px mx-2 pSocialMedia"
                    />
                  </a>
                )}
              </>
            );
          }
        )}
    </div>
  );
};
