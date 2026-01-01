import React from "react";
import { useNavigate } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import { replaceImage } from "../../../../helpers/helperFunction";
import {
  adminRelativePath,
  botRelativePath,
} from "../../../../helpers/relativePath";
import {
  BOT_EDIT,
  BOT_SETTINGS,
  INSTALLATION,
  LEADS,
} from "../../../../helpers/RoutesConstant";
import { Link } from "react-router-dom";
import { BotLog } from "@src/app/services/admin/bot";
import moment from "moment";

export interface Props {
  bot: BotLog;
}

const MyBotListCards: React.FC<Props> = ({ bot }) => {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("role") === "Admin";
  const handleEditBot = async (botId: any) => {
    if (isAdmin) {
      navigate(adminRelativePath(`manage/bot/${botId}`));
    } else {
      navigate(botRelativePath(`${BOT_EDIT}/${botId}`));
    }
  };

  const handleDeployBot = (botId: any) => {
    if (isAdmin) {
      navigate(adminRelativePath(`manage/bot/${INSTALLATION}/${botId}`));
    } else {
      navigate(botRelativePath(`${INSTALLATION}/${botId}`), {
        state: { botId: botId },
      });
    }
  };

  const handleSettings = (botId: any) => {
    if (isAdmin) {
      navigate(adminRelativePath(`manage/bot/${BOT_SETTINGS}/${botId}`));
    } else {
      navigate(botRelativePath(`${BOT_SETTINGS}/${botId}`));
    }
  };

  return (
    <div
      className={`card card-xl-stretch bgi-no-repeat overflow-hidden border position-relative`}
    >
      {bot.isWhatsAppConnected && (
        <div 
          className="position-absolute top-0 end-0 m-3 badge badge-circle badge-success p-2" 
          title="Connected to WhatsApp"
          style={{ width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <i className="fab fa-whatsapp fs-4 text-white"></i>
        </div>
      )}
      <div className={`card-body d-flex flex-column`}>
        <h3 className="card-title fw-bold text-white fs-2 text-dark mt-0 mb-3">
          {bot.name}{" "}
        </h3>

        <div className="d-flex justify-content-between align-items-center">
          <div
            className={`card-rounded d-flex justify-content-between  align-items-center`}
          >
            <Link
              to={
                isAdmin
                  ? adminRelativePath(`manage/bot/${LEADS}/${bot.id}`)
                  : botRelativePath(`${LEADS}/${bot.id}`)
              }
              // onClick={(e: any) => {
              //   handleLeads(bot.id);
              // }}
              className="cursor-pointer"
            >
              <div className="d-flex justify-content-start align-items-center pt-0">
                <KTSVG
                  path="/media/icons/duotune/general/gen002.svg"
                  className="svg-icon-dark svg-icon-2hx me-5"
                />
                <div className="d-flex flex-column">
                  <div className="text-white fw-bold fs-1 text-dark">
                    {bot.visitorCount}
                  </div>
                  <div className="text-white fw-semibold fs-6 text-dark">
                    Connects
                  </div>
                </div>
              </div>
            </Link>
          </div>
          <span className="symbol symbol-100px">
            <img
              className="align-self-center object-fit-contain"
              src={bot.avatar}
              onError={(err: any) => replaceImage(err)}
            />
          </span>
        </div>
      </div>

      <div
        className="card-body"
        style={{
          borderBottom: `5px solid ${bot.colour}`,
        }}
      >
        <div className="row">
          <div className="col-4">
            <a
              className="bg-light-warning rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
              onClick={(e: any) => {
                e.stopPropagation();
                handleEditBot(bot.id);
              }}
              title="Edit Flow"
            >
              <KTSVG
                path={`/media/icons/duotune/art/art005.svg`}
                className="svg-icon-3 text-warning"
              />
              <span className="text-warning fw-semibold fs-6">Edit Flow</span>
            </a>
          </div>
          <div className="col-4">
            <a
              className="bg-light-info rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
              onClick={(e: any) => {
                handleSettings(bot.id);
              }}
              title="Settings"
            >
              <KTSVG
                path="/media/icons/duotune/coding/cod001.svg"
                className="svg-icon-3 text-info"
              />
              <span className="text-info fw-semibold fs-6">Settings</span>
            </a>
          </div>
          <div className="col-4">
            <a
              className="bg-light-success rounded-2 cursor-pointer p-3 d-flex flex-column  border border-hover border-gray-300"
              onClick={(e: any) => {
                e.stopPropagation();
                handleDeployBot(bot.id);
              }}
              title="Deploy"
            >
              <KTSVG
                path="/media/icons/duotune/maps/map004.svg"
                className="svg-icon-3 text-success"
              />
              <span className="fw-semibold fs-6 text-success">Deploy</span>
            </a>
          </div>
        </div>
        {isAdmin && (
          <div>
            <h4 className="fw-normal mt-5">{`${bot.companyName}`}</h4>
            <span className="fw-normal">
              {`${moment(bot.createdDate).format("DD-MM-yyy HH:mm:ss A")}`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBotListCards;
