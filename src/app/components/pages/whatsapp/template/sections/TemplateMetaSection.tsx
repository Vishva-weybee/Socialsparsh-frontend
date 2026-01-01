import React from 'react';
import { TemplateFormValues } from '../types';
import { ErrorMessage, Field } from 'formik';

interface Props {
  values: TemplateFormValues;
  setFieldValue: (field: string, value: any) => void
}

const TemplateMetaSection: React.FC<Props> = ({ values, setFieldValue }) => {
  return (
    <div className="mb-5">
      <div className="row mb-4">
        <label className="col-lg-3 col-form-label fw-bold fs-6 required">Template Name</label>
        <div className="col-lg-9">
          <Field
            type="text"
            className="form-control"
            value={values.name}
            placeholder="Enter template name"
            name="name"
          />
          <div className='fv-plugins-message-container'>
            <ErrorMessage name={`name`} component="div" className="fv-help-block" />
          </div>
        </div>
      </div>
      <div className="row mb-4">
        <label className="col-lg-3 col-form-label fw-bold fs-6 required">Type</label>
        <div className="col-lg-9">
          <div className="d-flex border rounded overflow-hidden">
            <button
              type="button"
              className={`flex-fill btn d-flex align-items-center justify-content-center ${values.category === 'MARKETING' ? 'bg-light border-0 fw-bold' : 'bg-white border-0'}`}
              style={{ minHeight: 48 }}
              onClick={() => {
                setFieldValue('category', 'MARKETING');
              }}
            >
              <i className="bi bi-megaphone me-2" /> Marketing
            </button>
            <button
              type="button"
              className={`flex-fill btn d-flex align-items-center justify-content-center ${values.category === "UTILITY" ? 'bg-light border-0 fw-bold' : 'bg-white border-0'}`}
              style={{ minHeight: 48, borderLeft: '1px solid #dee2e6', borderRight: '1px solid #dee2e6' }}
              onClick={() => {
                setFieldValue('category', 'UTILITY');
              }}
            >
              <i className="bi bi-bell me-2" /> Utility
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateMetaSection; 