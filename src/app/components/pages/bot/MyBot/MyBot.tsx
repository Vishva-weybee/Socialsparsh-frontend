import { useEffect, useState } from "react";
import { getAllBotByUser } from "../../../../reducers/botReducers/MyBot/myBotactions";
import Loader from "../../../commomComponent/common/Loader";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import MyBotListCards from "../MyBot/MyBotListCards";
import { useNavigate } from "react-router-dom";
import { NEW_BOT } from "../../../../helpers/RoutesConstant";
import { KTSVG } from "../../../../../_metronic/helpers";
import { Title } from "../../../commomComponent/common/Title";
import { CanvasModal } from "../EditBot/EditBotMobileModal/CanvasModal";
import CreateNewBot from "../NewBot/CreateNewBot";
import { NoDataFound } from "../../../commomComponent/common/NoDataFound";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { ITEMS_PER_PAGE_BOT } from "@src/app/helpers/GlobalConstants";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

const MyBot = () => {
  const navigate = useNavigate();

  const [isAlert, setIsAlert] = useState({ isOpen: false, id: 0 });
  const [isBotEdit, setIsBotEdit] = useState<any>({ isOpen: false, bot: {} });

  const { loading, myBots, myBotError } = useAppSelector(
    (state) => state.myBotReducer
  );
  const dispatch = useAppDispatch();

  const { searchObj } = useSearchObj();

  useEffect(() => {
    if (searchObj) {
      dispatch(getAllBotByUser(searchObj));
    }
  }, [searchObj]);

  const cancelBotEdit = () => setIsBotEdit({ isOpen: false, bot: {} });

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <>
      <div className="my-bot app-container container-xxl">
        <Title
          titleName="My Bots"
          breadcrumbClass="d-none"
          backbtnClass="d-none"
        >
          <div>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => navigate(`/bot/${NEW_BOT}`)}
            >
              <KTSVG
                path="/media/icons/duotune/arrows/arr075.svg"
                className="svg-icon-2"
              />
              Create New Bot
            </button>
          </div>
        </Title>
        {myBotError ? (
          <ErrorMessage err={myBotError} />
        ) : myBots?.records?.length == 0 ? (
          <NoDataFound dataName={"Bots"} />
        ) : (
          <>
            <div className="row">
              {myBots?.records?.map((bot: any) => (
                <div className="col-xl-4 col-md-6 mb-6" key={bot.id}>
                  <MyBotListCards bot={bot} />
                </div>
              ))}
            </div>

            <Pagination
              total_Record_Count={myBots?.total_Record_Count}
              itemsPerPage={ITEMS_PER_PAGE_BOT}
            />
          </>
        )}
      </div>
      {
        <CanvasModal
          show={isBotEdit.isOpen}
          onHide={cancelBotEdit}
          isButtons={false}
        >
          <CreateNewBot
            isBotEdit={true}
            cancelFun={cancelBotEdit}
            className="p-0"
          />
        </CanvasModal>
      }
    </>
  );
};

export default MyBot;
