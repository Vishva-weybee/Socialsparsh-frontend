import { KTSVG } from "@src/_metronic/helpers";
import {
  CAMPAIGN_VISITORS,
  EDIT_CAMPAIGN,
} from "@src/app/helpers/RoutesConstant";
import { replaceImage } from "@src/app/helpers/helperFunction";
import {
  adminRelativePath,
  campaignRelativePath,
} from "@src/app/helpers/relativePath";
import moment from "moment";
import { Link, useNavigate } from "react-router-dom";

interface PropsModel {
  campaign: any;
  handleQrCode: any;
  handleLink: any;
  handleDelete: any;
  setIsEditable: Function;
}
const getImageUrl = (imageUrl: string) => {
  return `${imageUrl}?v=${new Date().getTime()}`; // Append timestamp
};

export const CampaignCard: React.FC<PropsModel> = ({
  campaign,
  handleQrCode,
  handleLink,
  handleDelete,
  setIsEditable,
}) => {
  const isAdmin = localStorage.getItem("role") === "Admin";
  const navigate = useNavigate();
  return (
    <div
      className={`card card-xl-stretch bgi-no-repeat overflow-hidden border border-2 border-gray-300 border-hover rounded-3 shadow-sm mb-5`}
    >
      <div className="card-body d-flex flex-column">
        <h3 className="card-title fw-bold text-white fs-2 text-dark mt-0 mb-3">
          {campaign.campaignName}
        </h3>
        <div className="d-flex justify-content-between align-items-center">
          <div className="card-rounded d-flex justify-content-between  align-items-center">
            <Link
              to={
                isAdmin
                  ? adminRelativePath(`manage/campaign/visitor/${campaign.id}`)
                  : campaignRelativePath(`${CAMPAIGN_VISITORS}/${campaign.id}`)
              }
              className="cursor-pointer"
            >
              <div className="d-flex justify-content-start align-items-center pt-0">
                <KTSVG
                  path="/media/icons/duotune/general/gen002.svg"
                  className="svg-icon-dark svg-icon-2hx me-5"
                />

                <div className="d-flex flex-column">
                  <div className="text-white fw-bold fs-1 text-dark">
                    {campaign.visitorCount}
                  </div>
                  <div className="text-white fw-semibold fs-6 text-dark">
                    Visitors
                  </div>
                </div>
              </div>
            </Link>
          </div>
          <span className="symbol symbol-100px">
            <img
              className="align-self-center object-fit-contain"
              src={getImageUrl(campaign.campaignImagePath)}
              onError={(err: any) => replaceImage(err)}
            />
          </span>
        </div>

        <div className="pt-5">
          <div className="row">
            <div className="col-3">
              <a
                className="bg-light-primary rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
                onClick={(e: any) => {
                  e.stopPropagation();
                  if (
                    import.meta.env.MODE !== "development" &&
                    campaign.isEditable === false &&
                    isAdmin === false
                  ) {
                    if (campaign.visitorCount > 20) {
                      setIsEditable(false);
                      return;
                    }
                  }
                  if (isAdmin) {
                    navigate(
                      adminRelativePath(`manage/campaign/${campaign.id}`)
                    );
                  } else {
                    navigate(
                      campaignRelativePath(`${EDIT_CAMPAIGN}${campaign.id}`)
                    );
                  }
                }}
                title="Edit"
              >
                <KTSVG
                  path={`/media/icons/duotune/art/art005.svg`}
                  className="svg-icon-3 text-primary"
                />
                <span className="text-primary fw-semibold fs-7 mt-1">Edit</span>
              </a>
            </div>
            {!isAdmin && (
              <div className="col-3">
                <a
                  className="bg-light-warning rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
                  onClick={(e: any) => {
                    e.stopPropagation();
                    handleQrCode(
                      `${import.meta.env.VITE_REACT_APP_CAMPAIGN_URL}${
                        campaign.url
                      }`,
                      campaign.campaignName
                    );
                  }}
                  title="QR"
                >
                  <KTSVG
                    path="/media/icons/duotune/general/gen025.svg"
                    className="svg-icon-3 text-warning"
                  />
                  <span className="text-warning fw-semibold fs-7 mt-1">QR</span>
                </a>
              </div>
            )}
            <div className="col-3">
              <a
                className="bg-light-info rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
                onClick={(e: any) =>
                  handleLink(campaign.url, campaign.campaignName)
                }
                title="Link"
              >
                <KTSVG
                  path="/media/icons/duotune/communication/com008.svg"
                  className="svg-icon-3 text-info"
                />
                <span className="text-info fw-semibold fs-7 mt-1">Link</span>
              </a>
            </div>
            {!isAdmin && (
              <div className="col-3">
                <a
                  className="bg-light-danger rounded-2 cursor-pointer p-3 d-flex flex-column border border-hover border-gray-300"
                  onClick={(e: any) => {
                    e.stopPropagation();
                    handleDelete(campaign.id);
                  }}
                  title="Delete"
                >
                  <KTSVG
                    path="/media/icons/duotune/maps/map004.svg"
                    className="svg-icon-3 text-danger"
                  />
                  <span className="fw-semibold text-danger fs-7 mt-1">
                    Delete
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
        {isAdmin && (
          <div>
            <h4 className="fw-normal mt-5">{`${campaign.companyName}`}</h4>
            <span className="fw-normal">
              {`${moment(campaign.createdDate).format("DD-MM-yyy HH:mm:ss A")}`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
