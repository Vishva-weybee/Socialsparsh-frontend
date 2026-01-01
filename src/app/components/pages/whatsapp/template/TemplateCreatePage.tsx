import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

import TemplateMetaSection from './sections/TemplateMetaSection';
import TemplateHeaderSection from './sections/TemplateHeaderSection';
import TemplateBodySection from './sections/TemplateBodySection';
import TemplateFooterSection from './sections/TemplateFooterSection';
import TemplateButtonSection from './sections/TemplateButtonSection';
import TemplatePreview from './TemplatePreview';

import { TemplateFormValues } from './types';
import { registerTemplateAction } from '@src/app/reducers/whatsappReducers/messageTemplateReducer/messageTemplateAction';
import { connect } from 'react-redux';
import { ADD, ADDING, PLEASE_WAIT, SUBMIT } from '@src/app/helpers/GlobalConstants';
import { REGISTER } from 'redux-persist';
import { useNavigate } from 'react-router';
import { showToastMessageFailure, showToastMessageSuccess } from '@src/app/helpers/helperFunction';
import { whatsAppRelativePath } from '@src/app/helpers/relativePath';
import { MESSAGE_TEMPLATE } from '@src/app/helpers/RoutesConstant';
import { Title } from '@src/app/components/commomComponent/common/Title';
import FixedHeader from '@src/app/components/commomComponent/common/FixedHeader';
import { KTCard } from '@src/_metronic/helpers/components/KTCard';

const initialValues: TemplateFormValues = {
  name: '',
  category: "UTILITY",
  language: 'en_US',
  header: null,
  body: {
    text: '',
    data: '',
    example: [],
  },
  footer: "",
  buttons: [],
};

const validationSchema = Yup.object({
  name: Yup.string().required('Template Name Required'),
  category: Yup.string().required('Template Type Required'),
  language: Yup.string().required('Required'),
  header: Yup.object().nullable().test(
    'media-header-example',
    'Please upload a file for the header',
    function(value: any) {
      if (!value) return true; // No header is valid
      const format = value.format?.toUpperCase();
      if (['IMAGE', 'VIDEO', 'DOCUMENT'].includes(format)) {
        // Media headers require an example (uploaded file URL)
        return value.example && value.example.length > 0;
      }
      return true; // TEXT and other types don't require example validation here
    }
  ),
  body: Yup.object().shape({
    text: Yup.string().required('Body Text Required'),
    example: Yup.array()
      .of(Yup.string().required('Example Required'))
      .required('Example Required'),
  }),
});

interface Props {
  registerTemplate: (data: TemplateFormValues, callback?: Function) => Promise<void>;
  loading: boolean;
  error?: any;
  data?: any;
}
const TemplateCreatePage: React.FC<Props> = ({ registerTemplate, loading, error, data }) => {

  const navigate = useNavigate();
  const onSubmit = async (values: TemplateFormValues) => {
    const callback = (error: any, data?: any) => {
      if (error) {
        showToastMessageFailure(error?.response?.data?.error?.errorMessage || error.message || 'Failed to register template');
      } else {
        showToastMessageSuccess('Template registered successfully');
        navigate(whatsAppRelativePath(MESSAGE_TEMPLATE));
      }
    }
    await registerTemplate(values, callback);
  };

  return (
    <div className="container-xxl app-container pt-3 pt-lg-0">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ values, setValues, setFieldValue }) => (
          <Form>
            <FixedHeader>
              <Title
                titleName={"Create WhatsApp Template"}
                path={whatsAppRelativePath(MESSAGE_TEMPLATE)}
              />
            </FixedHeader>
            <div className="row g-5 g-lg-7">
              <div className="col-12 col-lg-8 order-2 order-lg-1">
                <KTCard className='p-md-8 p-5'>
                  <TemplateMetaSection
                    values={values}
                    setFieldValue={setFieldValue}
                  />

                  <TemplateHeaderSection
                    values={values}
                    setFieldValue={setFieldValue}
                  />

                  <TemplateBodySection
                    values={values}
                    setFieldValue={setFieldValue}
                  />

                  <TemplateFooterSection
                    values={values}
                    setFieldValue={setFieldValue}
                  />

                  <TemplateButtonSection
                    values={values}
                    setFieldValue={setFieldValue}
                  />

                  <div className="d-flex justify-content-end mt-8 mt-lg-10">
                    <button type="submit" className="btn btn-primary btn-lg w-100 w-sm-auto" disabled={loading}>
                      {loading ? PLEASE_WAIT : SUBMIT}
                    </button>
                  </div>
                  
                </KTCard>


              </div>

              <div className="col-12 col-lg-4 order-1 order-lg-2">
                <div className="sticky-top" style={{ top: '7rem', zIndex: 1 }}>
                  <TemplatePreview values={values} />
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  loading: state.whatsAppTemplateReducer.loading,
  error: state.whatsAppTemplateReducer.error,
  data: state.whatsAppTemplateReducer.data,
});

const mapDispatchToProps = (dispatch: any) => ({
  registerTemplate: (data: TemplateFormValues, callback?: Function) =>
    dispatch(registerTemplateAction(data, callback)),
});

export default connect(mapStateToProps, mapDispatchToProps)(TemplateCreatePage);

function validateForm() {
  throw new Error('Function not implemented.');
}

