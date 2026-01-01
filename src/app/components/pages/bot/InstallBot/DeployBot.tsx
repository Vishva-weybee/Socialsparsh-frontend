import { InstallBot } from "./InstallBot";
import { Title } from "../../../commomComponent/common/Title";
import WhatsAppInstallGuide from "./WhatsAppInstallGuide";
import { useEffect } from "react";
import { getBotName } from "../../../../reducers/botReducers/MyBot/myBotactions";
import { connect } from "react-redux";
import { useParams } from "react-router";
import { Error404 } from "../../../errors/components/Error404";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { getBotDetailForCreateBot } from "@src/app/reducers/botReducers/EditFlow/actions";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";

interface Props {
  loading: any;
  getBotById: Function;
  botDetails: any;
}

const DeployBot: React.FC<Props> = ({ loading, getBotById, botDetails }) => {
  const { botId } = useParams();
  const dispatch = useAppDispatch();
  const { nameLoading, botName } = useAppSelector(
    (state) => state.myBotReducer
  );

  useEffect(() => {
    if (botId) {
      dispatch(getBotName(Number(botId)));
      getBotById(botId);
    }
  }, [botId]);

  const tabs = [
    {
      name: "Web",
      component: (
        <InstallBot
          botColor={botDetails?.data?.colour}
          botName={botDetails?.data?.name}
        />
      ),
    },
    { name: "WhatsApp", component: <WhatsAppInstallGuide /> },
  ];

  if (loading || nameLoading || botDetails.loading)
    return <Loader fullScreen />;
  return !botName ? (
    <Error404 />
  ) : (
    <div className="app-container container-xxl pt-3 pt-lg-0">
      <FixedHeader>
        <Title titleName={`${botName} - Deploy`} breadcrumbClass="d-none" />
      </FixedHeader>
      <div className="accordion" id="kt_accordion_1">
        {tabs.map((tab: any, i: any) => {
          return (
            <div className="accordion-item" key={i}>
              <h2
                className="accordion-header"
                id={`kt_accordion_1_header_${i + 1}`}
              >
                <button
                  className={`accordion-button fs-4 fw-bold`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#kt_accordion_1_body_${i + 1}`}
                  aria-expanded={`${i == 0 ? true : false}`}
                  aria-controls={`kt_accordion_1_body_${i + 1}`}
                >
                  {tab.name}
                </button>
              </h2>
              <div
                id={`kt_accordion_1_body_${i + 1}`}
                className={`accordion-collapse collapse show`}
                aria-labelledby={`kt_accordion_1_header_${i + 1}`}
                data-bs-parent="#kt_accordion_1"
              >
                <div className="accordion-body">{tab.component}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    loading: state.myBotReducer.loading,
    botDetails: state.getBotDetailsForCreateBot,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getBotById: (id: number) => dispatch(getBotDetailForCreateBot(id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(DeployBot);
