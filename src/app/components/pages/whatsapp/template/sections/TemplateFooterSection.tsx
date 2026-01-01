import React from 'react';
import { TemplateFormValues } from '../types';

interface Props {
  values: TemplateFormValues;
  setFieldValue: (field: string, value: any) => void;
}

const TemplateFooterSection: React.FC<Props> = ({ values, setFieldValue  }) => {
  return (
    <div className="mb-5">
      <h5 className="mb-3">Footer</h5>
      <div className="row mb-3">
        <label className="col-lg-3 col-form-label fw-bold fs-6">Footer Text</label>
        <div className="col-lg-9">
          <input
            type="text"
            className="form-control"
            value={values.footer}
            onChange={e => setFieldValue('footer', e.target.value)}
            placeholder="Enter footer text"
          />
        </div>
      </div>
    </div>
  );
};

export default TemplateFooterSection; 