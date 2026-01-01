import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { getWhatsAppInsightsAction } from '@src/app/reducers/whatsappReducers/insightsReducer/whatsappInsightsAction';
import { getWhatsAppAccountAction } from '@src/app/reducers/whatsappReducers/manageAccountReducer/whatsappAccountActions';
import { KTSVG } from '@src/_metronic/helpers';
import { Title } from '@src/app/components/commomComponent/common/Title';

interface InsightsProps {
  getInsights: () => void;
  getAccount: () => void;
  loading: boolean;
  data: {
    groups: number;
    contacts: number;
    campaigns: number;
    messages: number;
  } | null;
  error: string | null;
  accountData: any;
}

const Insights: React.FC<InsightsProps> = ({ getInsights, getAccount, loading, data, error, accountData }) => {
  const navigate = useNavigate();

  useEffect(() => {
    getInsights();
    getAccount();
  }, []);

  const getCardStyle = (color: string) => {
    const styles: any = {
      primary: {
        backgroundColor: '#7239EA',
      },
      success: {
        backgroundColor: '#50CD89',
      },
      info: {
        backgroundColor: '#009EF7',
      },
      warning: {
        backgroundColor: '#F1416C',
      }
    };
    return styles[color] || styles.primary;
  };

  const StatCard = ({ title, count, iconPath, color, path }: any) => {
    const cardStyle = getCardStyle(color);
    
    return (
      <div className="col-lg-3 col-sm-6 col-12">
        <div 
          className="card card-flush mb-6 cursor-pointer" 
          onClick={() => navigate(path)}
          style={cardStyle}
        >
          <div className="card-header pt-5 mb-3">
            <div 
              className="d-flex flex-center rounded-circle h-80px w-80px"
              style={{
                border: '1px dashed rgba(255, 255, 255, 0.4)',
                backgroundColor: cardStyle.backgroundColor,
              }}
            >
              <KTSVG
                path={iconPath}
                className="svg-icon-white svg-icon-2hx"
              />
            </div>
          </div>
          <div className="card-body d-flex align-items-end mb-3">
            <div className="d-flex align-items-center">
              <span className="fs-2hx text-white fw-bold me-6">
                {loading ? (
                  <span className="spinner-border spinner-border-sm"></span>
                ) : (
                  count || 0
                )}
              </span>
              <div className="fw-bold fs-6 text-white">
                <span className="d-block">{title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const isConnected = accountData?.account?.success && accountData?.account?.data && accountData?.account?.data?.isActive;
  
  return (
    <div className="app-container container-xxl">
      <Title
        titleName="WhatsApp Insights"
        backbtnClass="d-none"
        breadcrumbClass="d-none"
      >
        <div>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => navigate('/whatsapp/account')}
          >
            <span 
              className={`badge badge-circle badge-${isConnected ? 'success' : 'danger'}`}
              style={{ 
                width: '10px', 
                height: '10px',
                display: 'inline-block',
                verticalAlign: 'middle',
                marginRight: '8px',
                border: '2px solid white'
              }}
            ></span>
            <span style={{ verticalAlign: 'middle' }}>WhatsApp Account</span>
          </button>
        </div>
      </Title>

      {error ? (
        <div className="alert alert-danger">
          {error}
        </div>
      ) : (
        <div className="row">
          <StatCard
            title="Groups"
            count={data?.groups}
            iconPath="/media/icons/duotune/communication/com014.svg"
            color="success"
            path="/whatsapp/groups"
          />
          <StatCard
            title="Contacts"
            count={data?.contacts}
            iconPath="/media/icons/duotune/communication/com005.svg"
            color="info"
            path="/whatsapp/contacts"
          />
          <StatCard
            title="Campaigns"
            count={data?.campaigns}
            iconPath="/media/icons/duotune/general/gen007.svg"
            color="warning"
            path="/whatsapp/campaigns"
          />
          <StatCard
            title="Messages"
            count={data?.messages}
            iconPath="/media/icons/duotune/communication/com012.svg"
            color="primary"
            path="/whatsapp/messages"
          />
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  loading: state.whatsappInsightsReducer?.loading || false,
  data: state.whatsappInsightsReducer?.data || null,
  error: state.whatsappInsightsReducer?.error || null,
  accountData: state.whatsappAccountReducer,
});

const mapDispatchToProps = (dispatch: any) => ({
  getInsights: () => dispatch(getWhatsAppInsightsAction()),
  getAccount: () => dispatch(getWhatsAppAccountAction()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Insights); 