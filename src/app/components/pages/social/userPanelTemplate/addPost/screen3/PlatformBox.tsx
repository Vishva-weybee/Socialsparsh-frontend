interface platformProps {
  isChecked: boolean;
  handleChange: Function;
  data: any;
}

const images: { [x: number]: string } = {
  1: "/media/svg/brand-logos/facebook.svg",
  2: "/media/svg/brand-logos/instagram.svg",
  3: "/media/svg/brand-logos/X.svg",
  4: "/media/svg/brand-logos/linkedin.svg",
  5: "/media/svg/brand-logos/web.svg",
  6: "/media/svg/brand-logos/google.svg",
  7: "/media/svg/brand-logos/youtube.svg",
};
export const PlatformBox: React.FC<platformProps> = ({
  isChecked,
  handleChange,
  data,
}) => {
  return (
    <>
      <label
        className={`bg-white d-flex align-items-center cursor-pointer my-2 me-5 p-sm-3 p-3 position-relative border rounded ${
          isChecked ? "border-primary" : "border-hover"
        }`}
      >
        <div className="symbol symbol-30px w-30px bg-light me-2">
          <img
            src={images[data.socialPlatformId]}
            className="p-sm-1 p-2"
            alt="social icon"
          />
        </div>

        <div className="d-flex w-100">
          <div className="d-flex align-items-center mb-0 w-100 justify-content-between">
            <span className="text-gray-800 text5 fw-bold text-break">
              {data?.socialPlatformId === 1 && data.pageName}
              {[2, 3].includes(data?.socialPlatformId) && data.userName}
              {data?.socialPlatformId === 4 && data?.localizedName}
              {data.socialPlatformId === 5 &&
                data.socialPlatform == "WEB" &&
                "Website"}
              {data?.socialPlatformId === 6 && data.title}
              {data?.socialPlatformId === 7 && data.channelName}
            </span>
            <span className="text-gray-400 fw-semibold fs-7 d-flex justify-content-end position-absolute platform-select-box">
              <input
                type="checkbox"
                name="checkboxes"
                value={data.id}
                checked={isChecked}
                onChange={(e) => handleChange(e, data)}
                // onClick={(e) => e.stopPropagation()}
                className="cursor-pointer"
                id="plaform-select-checkbox"
              />
            </span>
          </div>
        </div>
      </label>
    </>
  );
};
