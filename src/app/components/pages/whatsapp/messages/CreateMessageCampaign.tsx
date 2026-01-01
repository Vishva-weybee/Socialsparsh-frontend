import React, { useEffect, useState } from 'react';
import { Formik, Form, Field, FormikErrors, FormikTouched } from 'formik';
import * as Yup from 'yup';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router';
import { capitalizeFirstLetter, showToastMessageFailure, showToastMessageSuccess } from '@src/app/helpers/helperFunction';
import { whatsAppRelativePath } from '@src/app/helpers/relativePath';
import { WHATSAPP_CAMPAIGN } from '@src/app/helpers/RoutesConstant';
import { Title } from '@src/app/components/commomComponent/common/Title';
import FixedHeader from '@src/app/components/commomComponent/common/FixedHeader';
import { KTCard } from '@src/_metronic/helpers/components/KTCard';
import { getRegisteredTemplateListAction } from '@src/app/reducers/whatsappReducers/messageTemplateReducer/messageTemplateAction';
import { getListOfUserGroupNameAction } from '@src/app/reducers/whatsappReducers/manageGroupReducer/whatsappGroupAction';
import { PLEASE_WAIT } from '@src/app/helpers/GlobalConstants';
import { createWhatsAppCampaignAction } from '@src/app/reducers/whatsappReducers/messageCampaignReducer/whatsappCampaignAction';
import MultiSelect from '@src/app/helpers/CustomSelect';
import clsx from 'clsx';
import { uploadFileToS3 } from '@src/app/services/s3/s3Uploader';
import { convertBodyComponentVariables, convertButtonComponentVariables, convertHeaderComponentVariables, convertPreview, extractVariables, FormValues, ResetTemplateValues, SectionKey, Variable } from './MessageCampaignHelper';
import TemplatePreview from '../template/TemplatePreview';
import { set } from 'lodash';

interface Props {
  getRegisterWhatsAppTemplate: () => void;
  templateListLoading: boolean;
  templateListError?: any;
  templateListData?: any;
  getUserGroupsList: () => void;
  userGroupList: any;
  userGroupListLoading: boolean;
  createMessageCampaign: (data: any, callback?: Function) => Promise<void>;
  createMessageCampaignLoading: boolean;
}

const CreateMessageCampaign: React.FC<Props> = ({
  getRegisterWhatsAppTemplate,
  templateListLoading,
  templateListError,
  templateListData,
  getUserGroupsList,
  userGroupList,
  userGroupListLoading,
  createMessageCampaign,
  createMessageCampaignLoading,
}) => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);

  useEffect(() => {
    getRegisterWhatsAppTemplate();
    getUserGroupsList();
  }, []);

  const initialValues: FormValues = {
    name: '',
    templateId: null,
    optOutText: '',
    groups: [],
    headerType: 'NONE',
    headerMedia: '',
    minDelayInSeconds: '',
    maxDelayInSeconds: '',
    variables: {
      header: [],
      body: [],
      button: [],
    },
  };


  const handleTemplateChange = (selectedOption: any, setFieldValue: (field: string, value: any) => void) => {
    const template = templateListData?.data.find((temp: any) => temp.id === selectedOption?.value);
    if (!template) {
      ResetTemplateValues(setFieldValue);
      setSelectedTemplate(null);
      return;
    }
    setSelectedTemplate(template);
    setFieldValue('headerMedia', '');
    const headerComponent = template?.components?.find((c: any) => c.type === 'HEADER');
    const headerFormat = headerComponent?.format;
    setFieldValue('headerType', !headerFormat || headerFormat === 'TEXT' ? 'NONE' : headerFormat);
    const variables = extractVariables(template, setFieldValue);
    setFieldValue('variables', variables)
  };

  const variableSchema = Yup.object().shape({
    name: Yup.string().required(),
    required: Yup.boolean(),
    value: Yup.lazy((_, context) => {
      const parent = context?.parent;
      if (parent?.required) {
        return Yup.string()
          .required('This field is required')
          .test('is-not-blank', 'This field cannot be empty or contain only spaces', (value) => {
            return value ? value.trim().length > 0 : false;
          });
      } else {
        return Yup.string().nullable();
      }
    })
  });

  const validationSchema = Yup.object().shape({
    templateId: Yup.number().required('Template is required'),
    optOutText: Yup.string().nullable(),
    groups: Yup.array().min(1, 'At least one group must be selected'),
    minDelayInSeconds: Yup.number()
      .transform((value, originalValue) => (originalValue === '' || originalValue === null ? null : value))
      .nullable()
      .min(0, 'Delay cannot be negative')
      .integer('Delay must be a whole number'),
    maxDelayInSeconds: Yup.number()
      .transform((value, originalValue) => (originalValue === '' || originalValue === null ? null : value))
      .nullable()
      .integer('Delay must be a whole number')
      .test('max-gte-min', 'Maximum delay must be greater than or equal to minimum delay', function (value) {
        const { minDelayInSeconds } = this.parent as { minDelayInSeconds: number | null };
        if (value === null || value === undefined) {
          return true;
        }
        if (minDelayInSeconds === null || minDelayInSeconds === undefined) {
          return true;
        }
        return value >= minDelayInSeconds;
      }),
    variables: Yup.object().shape({
      body: Yup.array().of(variableSchema),
      header: Yup.array().of(variableSchema),
      button: Yup.array().of(variableSchema)
    })
  });

  const onSubmit = async (values: any) => {
    if ((values.headerType !== 'TEXT' && values.headerType != 'NONE') && !values.headerMedia) {
      showToastMessageFailure('Header media is required');
      return;
    }
    const toDelay = (val: number | '' | undefined | null) => {
      if (val === '' || val === undefined || val === null) {
        return 0;
      }
      const parsed = Number(val);
      return Number.isFinite(parsed) ? parsed : 0;
    };

    const minDelay = toDelay(values.minDelayInSeconds);
    const maxDelay = toDelay(values.maxDelayInSeconds || minDelay);

    const payload: any = {
      Name: values.name,
      TemplateId: values.templateId,
      OptOutText: values.optOutText,
      GroupIds: values.groups,
      MinDelayInSeconds: minDelay,
      MaxDelayInSeconds: maxDelay,
    };

    // Add Body if available
    const body = convertBodyComponentVariables(values);
    if (body.length > 0) {
      payload.Body = body;
    }

    // Add Button if available
    const button = convertButtonComponentVariables(values);
    if (button.length > 0) {
      payload.Buttons = button;
    }
    
    // Add Header if values.header is available
    if (values.headerType !== 'NONE') {
      if (values.headerType === 'TEXT' && values.variables.header && values.variables.header.length > 0) {
        // TEXT header with variables - use convertHeaderComponentVariables
        const headerVariables = convertHeaderComponentVariables(values);
        if (headerVariables.length > 0) {
          payload.Header = headerVariables;
        }
      } else if (values.headerType !== 'TEXT') {
        // Media header (IMAGE, VIDEO, DOCUMENT) - must be an array
        payload.Header = [{
          VariableIndex: 0,
          HeaderType: values.headerType,
          ValueSource: 'STATIC',
          StaticValue: values.headerMedia,
        }];
      }
    }
    try {
      const callback = (error: any, data?: any) => {
        if (error || !data?.success) {
          showToastMessageFailure(
            data?.message || error?.response?.data?.message || error?.response?.data?.error?.errorMessage ||  'Failed to create campaign'
          );
        } else {
          showToastMessageSuccess(data.message || 'Campaign created successfully');
          navigate(whatsAppRelativePath(WHATSAPP_CAMPAIGN));
        }
      };
      await createMessageCampaign(payload, callback);
    } catch (error) {
      showToastMessageFailure('Failed to create campaign');
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>, setFieldValue: Function, format: 'IMAGE' | 'VIDEO' | 'DOCUMENT') => {
    const file = event.target.files?.[0];
    if (file) {
      const { url } = await uploadFileToS3(file);
      setFieldValue('headerMedia', url);
      setFieldValue('headerType', format);
    }
  };

  return (
    <div className="container-xxl app-container pt-3 pt-lg-0 pb-5">
      <FixedHeader>
        <Title
          titleName="Create Message Campaign"
          path={whatsAppRelativePath(WHATSAPP_CAMPAIGN)}
        />
      </FixedHeader>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur, setFieldValue }) => {

          const getFieldError = (key: SectionKey, index: number) => {
            const err = errors.variables?.[key]?.[index] as FormikErrors<Variable> | undefined;
            const touch = touched.variables?.[key]?.[index] as FormikTouched<Variable> | undefined;
            return touch?.value && err?.value ? err.value : null;
          };

          return (
            <div className="row g-lg-7">
              <div className="col-12 col-lg-8 order-2 order-lg-1">
                <KTCard className='p-md-8 p-5'>
                  <Form id="campaign-form">
                      {/* Campaign Name */}
                      <div className="row mb-4 mb-lg-8">
                        <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                          Campaign Name
                        </label>
                        <div className="col-12 col-lg-8 fv-row">
                          <Field
                            name="name"
                            className={`form-control ${touched.name && errors.name ? 'is-invalid' : ''
                              }`}
                            value={values.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter campaign name"
                          />
                        </div>
                      </div>

                      {/* Group Selection */}
                      <div className="row mb-4 mb-lg-8">
                        <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 required mb-2 mb-lg-0">
                          Groups
                        </label>
                        <div className="col-12 col-lg-8 fv-row">
                          <Field
                            name="groups"
                            component={MultiSelect}
                            options={[...(userGroupList?.data || [])]
                              .sort((a: any, b: any) =>
                                (a?.name || '').localeCompare(b?.name || '', undefined, { sensitivity: 'base' })
                              )
                              .map((group: any) => ({
                                value: group.id,
                                label: group.name,
                              }))}
                            isMulti={true}
                            placeholder="Select Groups"
                            className={clsx("form-control",
                              touched.groups && errors.groups && "is-invalid"
                            )}
                            isSearchable={true}
                            onChange={(selectedOption: any) => {
                              setFieldValue("groups", selectedOption ? selectedOption.map((item: any) => item.value) : []);
                            }}
                          />
                          {errors.groups && touched.groups && (
                            <div className="fv-plugins-message-container">
                              <div className="fv-help-block">
                                <span role="alert">{errors.groups as string}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Message Delay */}
                      <div className="row mb-4 mb-lg-8">
                        <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 required mb-2 mb-lg-0">
                          Delay Between Messages (seconds)
                        </label>
                        <div className="col-12 col-lg-8 fv-row">
                          <div className="row g-3">
                            <div className="col-12 col-md-6">
                              <label className="form-label fw-semibold mb-1 fs-7 text-muted">Minimum</label>
                              <Field
                                type="number"
                                name="minDelayInSeconds"
                                className={clsx(
                                  "form-control",
                                  touched.minDelayInSeconds && errors.minDelayInSeconds && "is-invalid"
                                )}
                                min={0}
                                step={1}
                                placeholder="e.g., 1"
                              />
                              {touched.minDelayInSeconds && errors.minDelayInSeconds && (
                                <div className="fv-plugins-message-container">
                                  <div className="fv-help-block">
                                    <span role="alert">{errors.minDelayInSeconds as string}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className="col-12 col-md-6">
                              <label className="form-label fw-semibold mb-1 fs-7 text-muted">Maximum</label>
                              <Field
                                type="number"
                                name="maxDelayInSeconds"
                                className={clsx(
                                  "form-control",
                                  touched.maxDelayInSeconds && errors.maxDelayInSeconds && "is-invalid"
                                )}
                                min={0}
                                step={1}
                                placeholder="e.g., 3"
                              />
                              {touched.maxDelayInSeconds && errors.maxDelayInSeconds && (
                                <div className="fv-plugins-message-container">
                                  <div className="fv-help-block">
                                    <span role="alert">{errors.maxDelayInSeconds as string}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="form-text text-muted mt-2">
                            A random delay between the selected range will be applied before each contact message is sent.
                          </div>
                        </div>
                      </div>

                      {/* Opt Out Text */}
                      <div className="row mb-4 mb-lg-8">
                        <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 mb-2 mb-lg-0">
                          Opt Out Text
                        </label>
                        <div className="col-12 col-lg-8 fv-row">
                          <Field
                            name="optOutText"
                            className="form-control"
                            value={values.optOutText}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter opt-out keyword (e.g., STOP, UNSUBSCRIBE)"
                          />
                          <div className="form-text text-muted">
                            If a contact replies with this text, they will be automatically opted out
                          </div>
                        </div>
                      </div>

                      {/* Template Selection */}
                      <div className="row mb-4 mb-lg-8">
                        <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 required mb-2 mb-lg-0">
                          Template
                        </label>
                        <div className="col-12 col-lg-8 fv-row">
                          <Field
                            name="templateId"
                            component={MultiSelect}
                            options={[...(templateListData?.data || [])]
                              .sort((a: any, b: any) =>
                                (a?.name || '').localeCompare(b?.name || '', undefined, { sensitivity: 'base' })
                              )
                              .map((temp: any) => ({
                                value: temp.id,
                                label: `${temp.name} (${capitalizeFirstLetter(temp.category)})`,
                              }))}
                            isMulti={false}
                            placeholder="Select Template"
                              className={clsx("form-control capitalize",
                              touched.templateId && errors.templateId && "is-invalid"
                            )}
                            isSearchable={true}
                            onChange={(selectedOption: any) => {
                              handleTemplateChange(selectedOption, setFieldValue);
                              setFieldValue("templateId", selectedOption ? selectedOption.value : null);
                            }}
                            isClearable={true}
                          />
                          {errors.templateId && touched.templateId && (
                            <div className="fv-plugins-message-container">
                              <div className="fv-help-block">
                                <span role="alert">{errors.templateId as string}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Header Media Upload */}
                      {selectedTemplate?.components?.find((c: any) => c.type === 'HEADER' && c.format !== 'TEXT') && (
                        <div className="row mb-4 mb-lg-8">
                          <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 required mb-2 mb-lg-0">
                            Header Media
                          </label>
                          <div className="col-12 col-lg-8 fv-row">
                            {selectedTemplate.components.find((c: any) => c.type === 'HEADER')?.format === 'IMAGE' && (
                              <input
                                type="file"
                                accept="image/png, image/jpeg"
                                onChange={(e) => handleFileChange(e, setFieldValue, 'IMAGE')}
                                className="form-control form-control-lg"
                              />
                            )}
                            {selectedTemplate.components.find((c: any) => c.type === 'HEADER')?.format === 'VIDEO' && (
                              <input
                                type="file"
                                accept="video/*"
                                onChange={(e) => handleFileChange(e, setFieldValue, 'VIDEO')}
                                className="form-control form-control-lg"
                              />
                            )}
                            {selectedTemplate.components.find((c: any) => c.type === 'HEADER')?.format === 'DOCUMENT' && (
                              <input
                                type="file"
                                accept=".pdf,.doc,.docx,.txt"
                                onChange={(e) => handleFileChange(e, setFieldValue, 'DOCUMENT')}
                                className="form-control form-control-lg"
                              />
                            )}
                            {selectedTemplate.components.find((c: any) => c.type === 'HEADER')?.format === 'LOCATION' && (
                              <input
                                type="text"
                                placeholder="Enter location URL"
                                onChange={(e) => setFieldValue('headerMedia', {
                                  type: 'LOCATION',
                                  url: e.target.value
                                })}
                                className="form-control form-control-lg"
                              />
                            )}
                          </div>
                        </div>
                      )}

                      {/* Template Variables */}
                      {(values.variables.header.length > 0 || values.variables.body.length > 0 || values.variables.button.length > 0) && (
                        <div className="row mb-4 mb-lg-8">
                          <label className="col-12 col-lg-4 col-form-label fw-bold fs-6 required mb-2 mb-lg-0">
                            Template Variables
                          </label>

                          <div className="col-12 col-lg-8 fv-row">
                            {(['HEADER', 'BODY', 'BUTTON'] as const).map((sectionKey) => {
                              type SectionKey = 'header' | 'body' | 'button';
                              const key = sectionKey.toLowerCase() as SectionKey;
                              const sectionVars = values.variables?.[key] || [];
                              if (!sectionVars.length) return null;
                              return (
                                <div key={key} className="mb-4">
                                  <h5 className="fw-bold text-capitalize mb-3">{key} Variables</h5>
                                  {sectionVars.map((variable: any, index: number) => {
                                    const isHeaderSection = key === 'header';
                                    const isBodySection = key === 'body';
                                    const isButtonSection = key === 'button';
                                    const isButtonWithUrl = key === 'button' && variable.type === 'URL';
                                    const valueType = variable.valueType || 'static';
                                    const value = variable.value || '';
                                    const defaultValue = variable.defaultValue || '';

                                    const handleValueChange = (newValue: string) => {
                                      const updatedSection = [...sectionVars];
                                      updatedSection[index] = {
                                        ...updatedSection[index],
                                        value: newValue,
                                      };
                                      setFieldValue(`variables.${key}`, updatedSection);
                                    };

                                    const handleDefaultValueChange = (newValue: string) => {
                                      const updatedSection = [...sectionVars];
                                      updatedSection[index] = {
                                        ...updatedSection[index],
                                        defaultValue: newValue,
                                      };
                                      setFieldValue(`variables.${key}`, updatedSection);
                                    };

                                    const handleValueTypeChange = (newType: string) => {
                                      const updatedSection = [...sectionVars];
                                      updatedSection[index] = {
                                        ...updatedSection[index],
                                        valueType: newType,
                                        value: '',
                                        defaultValue: '',
                                      };
                                      setFieldValue(`variables.${key}`, updatedSection);
                                    };
                                    const errorMessage = getFieldError(key, index);
                                    return (
                                      <div key={`${key}-${index}`} className="mb-3">
                                        <label className="form-label mb-2">
                                          {variable.name}
                                          {isButtonSection && variable.buttonType && (
                                            <span className="badge badge-light-info ms-2 text-uppercase" style={{fontSize: '9px'}}>
                                              {variable.buttonType.replace('_', ' ')}
                                            </span>
                                          )}
                                        </label>
                                        
                                        <div className="d-flex flex-column flex-sm-row gap-2">
                                          {(isHeaderSection || isBodySection || isButtonSection) && (
                                            <select
                                              className="form-select form-select-sm"
                                              style={{ maxWidth: '150px' }}
                                              value={valueType}
                                              onChange={(e) => handleValueTypeChange(e.target.value)}
                                            >
                                              <option value="static">Static Value</option>
                                              <option value="field">Field Value</option>
                                            </select>
                                          )}

                                          {valueType === 'field' && (isHeaderSection || isBodySection || isButtonSection) ? (
                                            <select
                                              className={`form-select form-select-sm flex-grow-1 ${errorMessage ? 'is-invalid' : ''}`}
                                              value={value}
                                              onChange={(e) => handleValueChange(e.target.value)}
                                            >
                                              <option value="">Select a field</option>
                                              <option value="FirstName">First Name</option>
                                              <option value="LastName">Last Name</option>
                                              <option value="Name">Name (FirstName LastName)</option>
                                              <option value="PhoneNumber">Mobile Number</option>
                                              <option value="Email">Email</option>
                                              <option value="CompanyName">Company Name</option>
                                              <option value="CustomField1">Custom Field 1</option>
                                              <option value="CustomField2">Custom Field 2</option>
                                              <option value="CustomField3">Custom Field 3</option>
                                              <option value="CustomField4">Custom Field 4</option>
                                              <option value="CustomField5">Custom Field 5</option>
                                            </select>
                                          ) : (
                                            <input
                                              type={isButtonWithUrl ? 'url' : 'text'}
                                              className={`form-control form-control-sm flex-grow-1 ${errorMessage ? 'is-invalid' : ''}`}
                                              value={value}
                                              onChange={(e) => handleValueChange(e.target.value)}
                                              placeholder={`Enter value for ${variable.name}`}
                                            />
                                          )}
                                        </div>
                                        
                                        {/* Default Value for Field Type */}
                                        {valueType === 'field' && (isHeaderSection || isBodySection || isButtonSection) && (
                                          <div className="mt-2">
                                            <input
                                              type="text"
                                              className="form-control form-control-sm"
                                              value={defaultValue}
                                              onChange={(e) => handleDefaultValueChange(e.target.value)}
                                              placeholder="Default value (optional)"
                                            />
                                            <div className="form-text text-muted small">
                                              This value will be used if the selected field is empty for a contact
                                            </div>
                                          </div>
                                        )}
                                        
                                        {errorMessage && (
                                          <div className="fv-plugins-message-container mt-1">
                                            <div className="fv-help-block">
                                              <span role="alert" className="text-danger">{errorMessage}</span>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      {/* Submit Button */}
                      <div className="d-flex justify-content-end mt-8 mt-lg-10">
                          <button type="submit" className="btn btn-primary btn-lg w-100 w-sm-auto" disabled={templateListLoading || userGroupListLoading || createMessageCampaignLoading}>
                          {(templateListLoading || userGroupListLoading || createMessageCampaignLoading) ? PLEASE_WAIT : "Run Campaign"}
                        </button>
                      </div>
                  </Form>
                </KTCard>
              </div>
              <div className="col-12 col-lg-4 order-1 order-lg-2 d-none d-lg-block">
                <div className="sticky-top" style={{ top: '1rem', zIndex: 1 }}>
                  <TemplatePreview values={selectedTemplate && convertPreview(values, selectedTemplate)} />
                </div>
              </div>
            </div>
          );
        }}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  templateListLoading: state.whatsappTemplateListReducer.loading,
  templateListError: state.whatsappTemplateListReducer.error,
  templateListData: state.whatsappTemplateListReducer.data,
  userGroupList: state.whatsappGroupListReducer.data,
  userGroupListLoading: state.whatsappGroupListReducer.loading,
  createMessageCampaignLoading: state.whatsappCampaignCreateReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  getRegisterWhatsAppTemplate: () => dispatch(getRegisteredTemplateListAction()),
  getUserGroupsList: () => dispatch(getListOfUserGroupNameAction()),
  createMessageCampaign: (data: any, callback?: Function) => dispatch(createWhatsAppCampaignAction(data, callback))
});

export default connect(mapStateToProps, mapDispatchToProps)(CreateMessageCampaign);


