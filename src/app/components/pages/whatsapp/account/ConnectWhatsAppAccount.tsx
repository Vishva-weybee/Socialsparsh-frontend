import React, { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { connect } from 'react-redux';
import { connectWhatsAppAccountAction, getWhatsAppAccountAction, disconnectWhatsAppAccountAction } from '@src/app/reducers/whatsappReducers/manageAccountReducer/whatsappAccountActions';
import FixedHeader from '@src/app/components/commomComponent/common/FixedHeader';
import { Title } from '@src/app/components/commomComponent/common/Title';
import { KTCard } from '@src/_metronic/helpers';
import { showToastErrorMessage } from '../../card/helper';
import { showToastMessageSuccess } from '@src/app/helpers/helperFunction';

interface props {
  connectWhatsAppAccount: (data: any, callback?: Function) => Promise<void>;
  getWhatsAppAccount: (callback?: Function) => Promise<void>;
  disconnectWhatsAppAccount: (callback?: Function) => Promise<void>;
  loadingWhatsappAccount: boolean;
  error?: any;
  whatsappAccount: any;
}

const ConnectWhatsAppAccount: React.FC<props> = ({
  connectWhatsAppAccount,
  getWhatsAppAccount,
  disconnectWhatsAppAccount,
  loadingWhatsappAccount,
  error,
  whatsappAccount
}) => {
  useEffect(() => {
    getWhatsAppAccount();
  }, []);

  const handleDisconnect = async () => {
    await disconnectWhatsAppAccount((isSuccess : boolean , error : any) => {
      getWhatsAppAccount();
      if (isSuccess) {
        showToastMessageSuccess('WhatsApp account disconnected');
      }
      else {
        showToastErrorMessage(error?.response?.data?.error?.errorMessage || error.message || 'Failed to disconnect WhatsApp account');
      }
    });
  };

  return (
    <div
      className={`app-container container-xxl pt-3 pt-lg-0`}
    >
      <FixedHeader>
        <Title
          titleName={"Connect WhatsApp Business"}
          breadcrumbClass="d-none"
        />
      </FixedHeader>
      <div id="kt_account_profile_details" className="card collapse show">
        <KTCard>
          <Formik
            enableReinitialize
            initialValues={{
              businessAccountId: whatsappAccount?.data?.businessAccountId || '',
              phoneNumberId: whatsappAccount?.data?.phoneNumberId || '',
              accessToken: whatsappAccount?.data?.accessToken || '',
              appId: whatsappAccount?.data?.appId || '',
              id: whatsappAccount?.data?.id || 0
            }}
            validationSchema={Yup.object({
              businessAccountId: Yup.string().required('Business Account Id is required'),
              phoneNumberId: Yup.string().required('Phone Number Id is required'),
              accessToken: Yup.string().required('Whatsapp Token is required'),
              appId: Yup.string().required('App Id is required'),
            })}
            onSubmit={async (values, { setSubmitting }) => {
              await connectWhatsAppAccount(values, (data: any , error : any) => {
                getWhatsAppAccount();
                setSubmitting(false);
                if (error) {
                  showToastErrorMessage(error?.response?.data?.error?.errorMessage || error.message || 'Failed to connect WhatsApp account');
                }else{
                  showToastMessageSuccess('WhatsApp account connected and templates synced successfully!');
                }
              });
            }}
          >
            {({ isSubmitting, values }) => (
              <Form>
                <div className="p-md-8 p-3">
                  <div className="mb-4 row align-items-center">
                    <label className="col-lg-3 col-form-label fw-bold fs-6 required">Business Account Id</label>
                    <div className="col-lg-9">
                      <Field
                        name="businessAccountId"
                        className="form-control form-control-solid"
                        placeholder="Enter Business Account Id"
                        value={values.businessAccountId}
                        readOnly={!!whatsappAccount && whatsappAccount.data?.isActive}
                      />
                      <ErrorMessage name="businessAccountId" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>
                  <div className="mb-4 row align-items-center">
                    <label className="col-lg-3 col-form-label fw-bold fs-6 required">Phone Number Id</label>
                    <div className="col-lg-9">
                      <Field
                        name="phoneNumberId"
                        className="form-control form-control-solid"
                        placeholder="Enter Phone Number Id"
                        value={values.phoneNumberId}
                        readOnly={!!whatsappAccount && whatsappAccount.data?.isActive}
                      />
                      <ErrorMessage name="phoneNumberId" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>
                  <div className="mb-4 row align-items-center">
                    <label className="col-lg-3 col-form-label fw-bold fs-6 required">Whatsapp Token</label>
                    <div className="col-lg-9">
                      <Field
                        name="accessToken"
                        className="form-control form-control-solid"
                        placeholder="Enter Whatsapp Token"
                        value={values.accessToken}
                        readOnly={!!whatsappAccount && whatsappAccount.data?.isActive}
                      />
                      <ErrorMessage name="accessToken" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>
                  <div className="mb-4 row align-items-center">
                    <label className="col-lg-3 col-form-label fw-bold fs-6 required">App Id</label>
                    <div className="col-lg-9">
                      <Field
                        name="appId"
                        className="form-control form-control-solid"
                        placeholder="Enter App Id"
                        value={values.appId}
                        readOnly={!!whatsappAccount && whatsappAccount.data?.isActive}
                      />
                      <ErrorMessage name="appId" component="div" className="text-danger small mt-1" />
                    </div>
                  </div>
                  
                  {/* Webhook Configuration - Show only when account is connected */}
                  {whatsappAccount && whatsappAccount.data?.isActive && (
                    <>
                      <div className="separator my-6"></div>
                      
                      <div className="mb-4">
                        <label className="form-label fw-bold fs-6">Callback URL :</label>
                        <div className="position-relative">
                          <div className="p-4 pe-15 bg-dark rounded">
                            <span className="text-warning" style={{ wordBreak: 'break-all' }}>
                              https://api.socialsparsh.com/Webhook/whatsapp_webhook
                            </span>
                          </div>
                          <button
                            type="button"
                            className="btn btn-icon btn-sm btn-light position-absolute top-0 end-0 m-2"
                            onClick={() => {
                              navigator.clipboard.writeText('https://api.socialsparsh.com/Webhook/whatsapp_webhook');
                              showToastMessageSuccess('Callback URL copied to clipboard');
                            }}
                            title="Copy URL"
                          >
                            <i className="far fa-copy fs-7"></i>
                          </button>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label className="form-label fw-bold fs-6">Verify token :</label>
                        <div className="position-relative">
                          <div className="p-4 pe-15 bg-dark rounded">
                            <span className="text-warning">SocialSparshWhatsApp</span>
                          </div>
                          <button
                            type="button"
                            className="btn btn-icon btn-sm btn-light position-absolute top-0 end-0 m-2"
                            onClick={() => {
                              navigator.clipboard.writeText('SocialSparshWhatsApp');
                              showToastMessageSuccess('Verify token copied to clipboard');
                            }}
                            title="Copy Token"
                          >
                            <i className="far fa-copy fs-7"></i>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <div className="d-flex justify-content-end py-6 px-6 border-top">
                  {whatsappAccount && whatsappAccount.data?.isActive ? (
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={handleDisconnect}
                      disabled={loadingWhatsappAccount}
                    >
                      Disconnect
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Connecting...
                        </>
                      ) : (
                        'Connect'
                      )}
                    </button>
                  )}
                </div>
              </Form>
            )}
          </Formik>
        </KTCard>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  whatsappAccount: state.whatsappAccountReducer.account,
  loadingWhatsappAccount: state.whatsappAccountReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  connectWhatsAppAccount: (data: any, callback?: Function) =>
    dispatch(connectWhatsAppAccountAction(data, callback)),
  getWhatsAppAccount: (callback?: Function) =>
    dispatch(getWhatsAppAccountAction(callback)),
  disconnectWhatsAppAccount: (callback?: Function) =>
    dispatch(disconnectWhatsAppAccountAction(callback)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ConnectWhatsAppAccount); 