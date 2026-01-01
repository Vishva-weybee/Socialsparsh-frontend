import { useEffect, useRef, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { CMS_USER_IMG } from "@src/app/helpers/config";
import axios from "axios";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import ReactCrop, {
  centerCrop,
  makeAspectCrop,
  convertToPixelCrop,
  PixelCrop,
} from "react-image-crop";
import "react-image-crop/src/ReactCrop.scss";
import { canvasPreview } from "@src/app/helpers/canvasPreview";

export interface props {
  show: boolean;
  setShow: any;
  // values: any;
  image: any;
  callback: Function;
  cancelCallback?: Function;
  imageName: string | undefined;
  maxResultSize?: number;
  initialAspectRatio?: number;
  isWeb?: boolean;
}

const CropperModal: React.FC<props> = ({
  show,
  image,
  callback,
  cancelCallback,
  imageName,
  maxResultSize,
  setShow,
  initialAspectRatio,
  isWeb,
}) => {
  const [loading, setLoading] = useState(false);
  const [ratio, setRatio] = useState(initialAspectRatio);
  const imageRef = useRef<HTMLImageElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const [crop, setCrop] = useState<any>(null);
  const centerAspectCrop = (
    mediaWidth: number,
    mediaHeight: number,
    aspect: number
  ) => {
    return centerCrop(
      makeAspectCrop(
        { unit: "%", width: 100 },
        aspect,
        mediaWidth,
        mediaHeight
      ),
      mediaWidth,
      mediaHeight
    );
  };
  const onImageLoad = () => {
    setRatio(initialAspectRatio);
    if (imageRef.current) {
      const { width, height } = imageRef.current;

      if (ratio !== undefined) {
        const crop = centerAspectCrop(width, height, ratio);
        setCrop(crop);
      } else {
        setCrop({
          unit: "px",
          width: width,
          height: Math.min(width, height),
          aspect: undefined,
        });
      }
    }
  };

  useEffect(() => {
    onImageLoad();
  }, [ratio, imageRef.current]);

  const getCropData = async () => {
    setLoading(true);
    if (imageRef.current && previewCanvasRef.current && crop) {
      const mimetype = await fetch(imageRef.current.src, {
        method: "HEAD",
      }).then((response) => response.headers.get("Content-type"));
      await canvasPreview(
        imageRef.current!,
        previewCanvasRef.current!,
        convertToPixelCrop(
          crop,
          imageRef.current.width,
          imageRef.current.height
        ),
        maxResultSize
      );
      // await callback(previewCanvasRef?.current?.toDataURL());
      if (previewCanvasRef?.current) {
        previewCanvasRef.current.toBlob(async (blob) => {
          const formData = new FormData();
          const file = new File([blob as BlobPart], `${imageName}`);
          formData.append("file", file);

          try {
            const { data } = await axios.post(
              `${CMS_USER_IMG}?isWeb=${isWeb ? "true" : "false"}`,
              formData
            );

            await callback(data.data, file);

            setLoading(false);
          } catch (err: any) {}
        }, mimetype || "image/jpeg");
      }
    }
  };

  return (
    <Modal show={show} fullscreen={true} onHide={() => setShow(false)}>
      <div className="p-8">
        <div className="d-flex flex-column">
          <div className="d-flex justify-content-center align-items-center pb-5">
            <ReactCrop
              crop={crop}
              onChange={(c: PixelCrop) => {
                const { width, height } = c;
                if (
                  ratio !== undefined ||
                  (Math.floor(width) >= Math.floor(height) &&
                    width !== 0 &&
                    height !== 0)
                ) {
                  setCrop(c);
                }
              }}
              aspect={ratio}
            >
              <img
                ref={imageRef}
                src={image}
                alt="Image"
                // className="img-thumbnail"
                style={{ maxHeight: "80dvh" }}
                onLoad={onImageLoad}
              />
            </ReactCrop>
          </div>

          <div className="d-flex flex-stack justify-content-center">
            <div>
              <button
                type="button"
                className="btn btn-lg btn-primary me-4"
                data-kt-stepper-action=""
                onClick={getCropData}
                disabled={loading}
              >
                {loading ? PLEASE_WAIT : "Confirm"}
              </button>
              <button
                type="button"
                className="btn btn-lg btn-light btn-light btn-active-light-primary"
                data-kt-stepper-action="next"
                onClick={() => {
                  if (cancelCallback) {
                    cancelCallback();
                  }
                  setShow(false);
                }}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
          <canvas
            ref={previewCanvasRef}
            style={{
              display: "none",
              width: 512,
              height: 512,
              border: "1px solid red",
            }}
          />
        </div>
      </div>
    </Modal>
  );
};

export default CropperModal;
