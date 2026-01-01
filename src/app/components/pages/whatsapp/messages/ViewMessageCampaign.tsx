import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router';
import { whatsAppRelativePath } from '@src/app/helpers/relativePath';
import { WHATSAPP_CAMPAIGN } from '@src/app/helpers/RoutesConstant';
import { Title } from '@src/app/components/commomComponent/common/Title';
import FixedHeader from '@src/app/components/commomComponent/common/FixedHeader';
import { KTCard } from '@src/_metronic/helpers/components/KTCard';
import TemplatePreview from '../template/TemplatePreview';
import axios from 'axios';
import { BASE_URL } from '@src/app/helpers/config';
import Loader from '@src/app/components/commomComponent/common/Loader';
import { showToastMessageFailure } from '@src/app/helpers/helperFunction';

const ViewMessageCampaign: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { campId } = useParams<{ campId: string }>();
  const [loading, setLoading] = useState(true);
  const [campaignData, setCampaignData] = useState<any>(null);

  // Build back path with preserved search parameters from campaigns list
  // Use location.state first, then fall back to sessionStorage for persistence
  const getBackPath = () => {
    const basePath = whatsAppRelativePath(WHATSAPP_CAMPAIGN);
    let previousSearchParams = location.state?.previousSearchParams;
    
    // Fall back to sessionStorage if location.state is not available
    if (!previousSearchParams) {
      try {
        const stored = sessionStorage.getItem('campaignsListSearchParams');
        if (stored) {
          previousSearchParams = JSON.parse(stored);
        }
      } catch (e) {
        // Ignore parsing errors
      }
    }
    
    if (previousSearchParams) {
      // Build query string from preserved search parameters
      const queryParams = new URLSearchParams();
      Object.keys(previousSearchParams).forEach(key => {
        if (previousSearchParams[key] !== undefined && previousSearchParams[key] !== null && previousSearchParams[key] !== '') {
          queryParams.append(key, previousSearchParams[key]);
        }
      });
      const queryString = queryParams.toString();
      return queryString ? `${basePath}?${queryString}` : basePath;
    }
    
    return basePath;
  };

  useEffect(() => {
    if (campId) {
      fetchCampaignData();
    }
  }, [campId]);

  const fetchCampaignData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BASE_URL}WhatsappCampaign/ViewCampaign/${campId}`);
      
      if (response.data?.success && response.data?.data) {
        setCampaignData(response.data.data);
      } else {
        showToastMessageFailure('Failed to load campaign data');
        navigate(getBackPath());
      }
    } catch (error: any) {
      showToastMessageFailure(error?.response?.data?.error?.errorMessage || 'Failed to load campaign');
      navigate(getBackPath());
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!campaignData) {
    return null;
  }

  const getStatusClass = (status: string) => {
    switch ((status || '').toUpperCase()) {
      case 'COMPLETED':
        return 'bg-success text-white';
      case 'FAILED':
        return 'bg-danger text-white';
      case 'INPROGRESS':
      case 'IN_PROGRESS':
        return 'bg-warning text-dark';
      case 'SCHEDULED':
        return 'bg-info text-dark';
      default:
        return 'bg-secondary text-white';
    }
  };

  // Transform configuration data to match TemplatePreview format
  const minDelay =
    campaignData.minDelayInSeconds ??
    campaignData.MinDelayInSeconds ??
    0;
  const maxDelay =
    campaignData.maxDelayInSeconds ??
    campaignData.MaxDelayInSeconds ??
    minDelay;

  const config = campaignData.configuration || {};
  const previewData = {
    name: campaignData.templateName || '',
    category: campaignData.templateCategory || 'MARKETING',
    language: campaignData.templateLanguage || 'en_US',
    header: config.header?.format && config.header.format !== 'NONE' ? {
      format: config.header.format,
      text: config.header.text,
      example: config.header.variables?.length > 0 
        ? config.header.variables.map((v: any) => v.staticValue || v.contactFieldName)
        : []
    } : null,
    body: config.body ? {
      text: config.body.text,
      data: config.body.text,
      example: config.body.variables?.length > 0
        ? config.body.variables.map((v: any) => v.staticValue || v.contactFieldName || v.defaultValue || `{{${v.index + 1}}}`)
        : []
    } : { text: '', data: '', example: [] },
    footer: config.footer || '',
    buttons: config.buttons?.map((btn: any) => ({
      type: btn.type,
      text: btn.text,
      url: btn.url,
      phone_number: btn.phoneNumber,
      urlType: btn.urlType
    })) || []
  };

  return (
    <div className="container-xxl app-container pt-3 pt-lg-0 pb-5">
      <FixedHeader>
        <Title
          titleName="Campaign Detail"
          path={getBackPath()}
        />
      </FixedHeader>

      <div className="row g-lg-7">
        <div className="col-12 col-lg-8 order-2 order-lg-1">
          <KTCard className='p-md-8 p-5 mb-7'>
            {/* Campaign Name */}
            <div className="row mb-4 mb-lg-8">
              <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                Campaign Name
              </label>
              <div className="col-12 col-lg-8 fv-row">
                <div className="form-control bg-light">{campaignData.name}</div>
              </div>
            </div>

            {/* Selected Groups */}
            <div className="row mb-4 mb-lg-8">
              <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                Groups
              </label>
              <div className="col-12 col-lg-8 fv-row">
                {(campaignData.groups || campaignData.Groups) && ((campaignData.groups || campaignData.Groups) || []).length > 0 ? (
                  <div className="form-control bg-light">
                    {[...(campaignData.groups || campaignData.Groups)]
                      .sort((a: any, b: any) =>
                        (a?.name || a?.Name || '').localeCompare(b?.name || b?.Name || '', undefined, { sensitivity: 'base' })
                      )
                      .map((group: any, idx: number, arr: any[]) => (
                      <span key={group.id || group.Id}>
                        {group.name || group.Name}
                        {idx < arr.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="form-control bg-light text-muted">No groups selected</div>
                )}
              </div>
            </div>

            {/* Message Delay */}
            <div className="row mb-4 mb-lg-8">
              <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                Delay Between Messages
              </label>
              <div className="col-12 col-lg-8 fv-row">
                <div className="form-control bg-light">
                  {minDelay === maxDelay
                    ? `${minDelay} second${minDelay === 1 ? '' : 's'}`
                    : `${minDelay} – ${maxDelay} seconds`}
                </div>
                <div className="form-text text-muted">
                  The system waits a random time within this range before sending each contact message.
                </div>
              </div>
            </div>

            {/* Opt Out Text */}
            <div className="row mb-4 mb-lg-8">
              <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                Opt Out Text
              </label>
              <div className="col-12 col-lg-8 fv-row">
                <div className="form-control bg-light">
                  {campaignData.optOutText || 'Not specified'}
                </div>
                <div className="form-text text-muted">
                  If a contact replies with this text, they will be automatically opted out
                </div>
              </div>
            </div>

            {/* Template Information */}
            <div className="row mb-4 mb-lg-8">
              <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                Template
              </label>
              <div className="col-12 col-lg-8 fv-row">
                <div className="form-control bg-light">
                  {campaignData.templateName} ({campaignData.templateCategory})
                </div>
              </div>
            </div>

            {/* Header Media - if exists */}
            {config.header?.format && config.header.format !== 'NONE' && config.header.format !== 'TEXT' && config.header.variables?.length > 0 && (
              <div className="row mb-4 mb-lg-8">
                <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                  Header Media
                </label>
                <div className="col-12 col-lg-8 fv-row">
                  <div className="form-control bg-light">
                    {config.header.format}
                  </div>
                </div>
              </div>
            )}

            {/* Template Variables */}
            {(config.header?.variables?.length > 0 || config.body?.variables?.length > 0 || config.buttons?.some((b: any) => b.variable)) && (
              <div className="row mb-4 mb-lg-8">
                <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                  Template Variables
                </label>
                <div className="col-12 col-lg-8 fv-row">
                  {/* Header Variables */}
                  {config.header?.variables?.filter((v: any) => config.header.format === 'TEXT').length > 0 && (
                    <div className="mb-4">
                      <h5 className="fw-bold text-capitalize mb-3">Header Variables</h5>
                      {config.header.variables.map((variable: any, index: number) => (
                        <div key={`header-${index}`} className="mb-3">
                          <label className="form-label mb-2">{`{{${variable.index + 1}}}`}</label>
                          <div className="d-flex flex-column flex-sm-row gap-2">
                            <div className="form-control form-control-sm bg-light" style={{ maxWidth: '150px' }}>
                              {variable.valueSource === 'CONTACT_FIELD' ? 'Field Value' : 'Static Value'}
                            </div>
                            <div className="form-control form-control-sm bg-light flex-grow-1">
                              {variable.valueSource === 'CONTACT_FIELD' ? variable.contactFieldName : variable.staticValue}
                            </div>
                          </div>
                          {variable.valueSource === 'CONTACT_FIELD' && (
                            <div className="mt-2">
                              <div className="form-control form-control-sm bg-light">
                                {variable.defaultValue || ''}
                              </div>
                              <div className="form-text text-muted small">
                                This value will be used if the selected field is empty for a contact
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Body Variables */}
                  {config.body?.variables?.length > 0 && (
                    <div className="mb-4">
                      <h5 className="fw-bold text-capitalize mb-3">Body Variables</h5>
                      {config.body.variables.map((variable: any, index: number) => (
                        <div key={`body-${index}`} className="mb-3">
                          <label className="form-label mb-2">{`{{${variable.index + 1}}}`}</label>
                          <div className="d-flex flex-column flex-sm-row gap-2">
                            <div className="form-control form-control-sm bg-light" style={{ maxWidth: '150px' }}>
                              {variable.valueSource === 'CONTACT_FIELD' ? 'Field Value' : 'Static Value'}
                            </div>
                            <div className="form-control form-control-sm bg-light flex-grow-1">
                              {variable.valueSource === 'CONTACT_FIELD' ? variable.contactFieldName : variable.staticValue}
                            </div>
                          </div>
                          {variable.valueSource === 'CONTACT_FIELD' && (
                            <div className="mt-2">
                              <div className="form-control form-control-sm bg-light">
                                {variable.defaultValue || ''}
                              </div>
                              <div className="form-text text-muted small">
                                This value will be used if the selected field is empty for a contact
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Button Variables */}
                  {config.buttons?.filter((b: any) => b.variable).length > 0 && (
                    <div className="mb-4">
                      <h5 className="fw-bold text-capitalize mb-3">Button Variables</h5>
                      {config.buttons.filter((b: any) => b.variable).map((button: any, index: number) => {
                        const variable = button.variable;
                        return (
                          <div key={`button-${index}`} className="mb-3">
                            <label className="form-label mb-2">
                              {`{{${button.index + 1}}}`}
                              <span className="badge badge-light-info ms-2 text-uppercase" style={{fontSize: '9px'}}>
                                {button.type.replace('_', ' ')}
                              </span>
                            </label>
                            <div className="d-flex flex-column flex-sm-row gap-2">
                              <div className="form-control form-control-sm bg-light" style={{ maxWidth: '150px' }}>
                                {variable.valueSource === 'CONTACT_FIELD' ? 'Field Value' : 'Static Value'}
                              </div>
                              <div className="form-control form-control-sm bg-light flex-grow-1">
                                {variable.valueSource === 'CONTACT_FIELD' ? variable.contactFieldName : variable.staticValue}
                              </div>
                            </div>
                            {variable.valueSource === 'CONTACT_FIELD' && (
                              <div className="mt-2">
                                <div className="form-control form-control-sm bg-light">
                                  {variable.defaultValue || ''}
                                </div>
                                <div className="form-text text-muted small">
                                  This value will be used if the selected field is empty for a contact
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

          </KTCard>

          <div className="row g-7">
            <div className="col-12 col-lg-7">
              <KTCard className="p-5 h-100">
                <div className="d-flex align-items-center justify-content-between mb-5">
                  <h4 className="fw-bold text-gray-800 mb-0">Campaign Statistics</h4>
                </div>
                <div className="row g-4">
                  {[
                    { label: 'Total Messages', value: campaignData.statistics?.totalMessages ?? 0, color: 'primary' },
                    { label: 'Sent', value: campaignData.statistics?.sentMessages ?? 0, color: 'success' },
                    { label: 'Delivered', value: campaignData.statistics?.deliveredMessages ?? 0, color: 'info' },
                    { label: 'Read', value: campaignData.statistics?.readMessages ?? 0, color: 'warning' },
                    { label: 'Failed', value: campaignData.statistics?.failedMessages ?? 0, color: 'danger' },
                    { label: 'Replied', value: campaignData.statistics?.repliedMessages ?? 0, color: 'success' },
                  ].map((item, index) => (
                    <div className="col-6 col-sm-4" key={index}>
                      <div className={`border rounded-3 bg-light-${item.color} h-100`}>
                        <div className="py-5 px-4 text-center">
                          <div className={`fw-bold fs-2 text-${item.color}`}>{item.value}</div>
                          <div className="text-gray-700 fw-semibold fs-7">{item.label}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </KTCard>
            </div>
            <div className="col-12 col-lg-5">
              <KTCard className="p-5 h-100">
                <h4 className="fw-bold text-gray-800 mb-5">Status</h4>
                <div className="d-flex flex-column gap-4">
                  <span className={`badge py-3 px-4 fs-7 fw-bold text-uppercase align-self-start ${getStatusClass(campaignData.status)}`}>
                    {campaignData.status}
                  </span>
                  <div className="text-muted fs-7">
                    <div>
                      <span className="fw-semibold text-gray-600">Created:</span>{' '}
                      {campaignData.createdDate ? new Date(campaignData.createdDate).toLocaleString() : 'N/A'}
                    </div>
                    {campaignData.updatedDate && (
                      <div>
                        <span className="fw-semibold text-gray-600">Last Updated:</span>{' '}
                        {new Date(campaignData.updatedDate).toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>
              </KTCard>
            </div>
          </div>
        </div>

        {/* Template Preview */}
        <div className="col-12 col-lg-4 order-1 order-lg-2">
          <div className="sticky-top" style={{ top: '1rem', zIndex: 1 }}>
            <TemplatePreview values={previewData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMessageCampaign;
