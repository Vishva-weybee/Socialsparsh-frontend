import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { MY_BOT } from "../../../../helpers/RoutesConstant";
import { CodeBlock } from "@src/_metronic/partials";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { deployBotOnWeb } from "@src/app/reducers/botReducers/MyBot/myBotactions";
import { showToastMessageSuccess } from "@src/app/helpers/helperFunction";
import LoadingBtn from "@src/app/components/commomComponent/common/LoadingBtn";

interface Props {
  botName: string;
  botColor: string;
}

export const InstallBot: React.FC<Props> = ({ botName, botColor }) => {
  const navigate = useNavigate();
  const params = useParams();
  const { loading, domainDetails, error } = useAppSelector(
    (state) => state.getYourDomainReducer
  );
  const { deployLoading, deployError } = useAppSelector(
    (state) => state.myBotReducer
  );

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!params.botId) {
      navigate(`/bot/${MY_BOT}`);
    }
  }, []);

  const getContrastYIQ = (hexcolor: string) => {
    if (hexcolor?.includes("#")) {
      const splited = hexcolor.split("#")[1];
      var r = parseInt(splited.substr(0, 2), 16);
      var g = parseInt(splited.substr(2, 2), 16);
      var b = parseInt(splited.substr(4, 2), 16);
      var yiq = (r * 299 + g * 587 + b * 114) / 1000;
      return yiq >= 128 ? "black" : "white";
    }
  };

  const myCode = `<script type="text/javascript">
    window.config = window.config || {};
    window.config.id = ${params?.botId};
    window.config.height = "550px"; window.config.width = "350px";
    window.config.right = "30px"; window.config.bottom = "30px";
    window.config.color = "${botColor}"; window.config.iconColor = "${getContrastYIQ(
    botColor
  )}"; window.config.name = "${botName}";
    (function() {
        var scriptTag = document.createElement('script'); scriptTag.type = 'text/javascript'; scriptTag.async = true;
        scriptTag.src = "${import.meta.env.VITE_REACT_APP_DEPLOY_BOT_URL}";
        var element = document.getElementsByTagName('script')[0]; element.parentNode.insertBefore(scriptTag, element);
    })();
</script>`;

  const handleDeployOnWeb = () => {
    dispatch(
      deployBotOnWeb(Number(params.botId), { String: myCode }, () =>
        showToastMessageSuccess(
          "Bot is added to your website. You need to republish you website"
        )
      )
    );
  };

  return (
    <>
      <div className="card">
        <div className="fs-5 fw-bold text-gray-600">
          {`Copy this code snippet and insert it in the HTML of every web page
          where you want to display the chatbot or paste in footer before <body> tag
          closes to appear on each page.`}
        </div>
        <CodeBlock code={myCode} language="javascript" />
        {domainDetails.isHosted ? (
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-sm btn-primary"
              onClick={() => handleDeployOnWeb()}
            >
              {!deployLoading ? (
                "Deploy on Website"
              ) : (
                <LoadingBtn name="Deploying" />
              )}
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
};
