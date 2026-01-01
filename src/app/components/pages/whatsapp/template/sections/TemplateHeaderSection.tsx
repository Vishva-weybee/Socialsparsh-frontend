import React, { useRef } from 'react';
import { TemplateFormValues } from '../types';
import { uploadFileToS3 } from '@src/app/services/s3/s3Uploader';
import Loader from '@src/app/components/commomComponent/common/Loader';
import { Field } from 'formik';

interface Props {
  values: TemplateFormValues;
  setFieldValue: (field: string, value: any) => void;
}

const HEADER_TYPES = [
  { value: 'NONE', label: 'None', icon: 'bi-circle' },
  { value: 'TEXT', label: 'Text', icon: 'bi-type' },
  { value: 'IMAGE', label: 'Image', icon: 'bi-image' },
  { value: 'VIDEO', label: 'Video', icon: 'bi-play-circle' },
  { value: 'DOCUMENT', label: 'Document', icon: 'bi-file-earmark' },
  { value: 'LOCATION', label: 'Location' }
];

const TemplateHeaderSection: React.FC<Props> = ({ values, setFieldValue }) => {
  const [uploading , setUploading] = React.useState(false);
  const textInputRef = useRef<HTMLInputElement>(null);
  const headerType = values?.header?.format || 'NONE';

  const handleAddVariable = () => {
    if (headerType !== 'TEXT' || values?.header?.text?.includes('{{1}}')) return;
    setFieldValue('header.text', (values?.header?.text || '') + '{{1}}');
  };

  const handleFileChange = async (type: string, file: File | null) => {
    if (type === 'IMAGE' || type === 'VIDEO' || type === 'DOCUMENT') {
      if (!file) {
        setFieldValue('header.example', undefined);
        return;
      }
      setUploading(true);
      const { url } = await uploadFileToS3(file);
      setUploading(false);
      setFieldValue('header.example', [url]);
    }
  };

  return (
    <div className="mb-5">
      <h4 className="fw-bold mb-3">Header</h4>
      <select
        className="form-select mb-3"
        value={headerType}
        onChange={(e) => {
          const newType = e.target.value;
          if (newType === 'NONE') {
            setFieldValue('header', null);
          } else {
            // Preserve example if same media type, otherwise clear it
            const shouldPreserveExample = 
              values?.header?.format === newType && 
              ['IMAGE', 'VIDEO', 'DOCUMENT'].includes(newType) &&
              values?.header?.example;
            
            setFieldValue('header', { 
              format: newType,
              text: newType === 'TEXT' ? '' : undefined,
              media: undefined,
              example: shouldPreserveExample ? values?.header?.example : undefined
            });
          }
        }}
      >
        {HEADER_TYPES.map((type) => (
          <option key={type.value} value={type.value}>{type.label}</option>
        ))}
      </select>


      <div className='d-flex gap-2'> 
      {headerType === 'TEXT' && (
        <div className="mb-3 w-100">
          <div className="d-flex align-items-center">
            <input
              ref={textInputRef}
              type="text"
              className="form-control me"
              value={values?.header?.text || ''}
              onChange={(e) => setFieldValue('header.text', e.target.value.replace(/{{\d+}}/g, '{{1}}'))}
              placeholder="Enter header text"
            />

          </div>
          <div className="d-flex align-items-center justify-content-end mt-2">
            <button
              type="button"
              className="btn btn-light btn-sm"
              onClick={handleAddVariable}
              title="Add variable"
              disabled={values?.header?.text?.includes('{{1}}')}
            >
              + Add variable
            </button>
          </div>

          {values?.header?.text?.includes('{{1}}') && (
            <div className="d-flex align-items-center mt-1">
              <span className="me-2">{`{{1}}`}</span>
              <input
                type="text"
                className="form-control form-control-sm"
                style={{ width: 200 }}
                value={values?.header?.example?.[0] || ''}
                onChange={(e) => setFieldValue('header.example', [e.target.value])}
                placeholder="Sample value"
              />
            </div>
          )}
        </div>
      )}

      {headerType === 'IMAGE' && <input type="file" accept="image/*" className="form-control flex-grow-1" onChange={(e) => handleFileChange('IMAGE', e.target.files?.[0] || null)} />}
      {headerType === 'VIDEO' && <input type="file" accept="video/mp4" className="form-control flex-grow-1" onChange={(e) => handleFileChange('VIDEO', e.target.files?.[0] || null)} />}
      {headerType === 'DOCUMENT' && <input type="file" accept="application/pdf" className="form-control flex-grow-1" onChange={(e) => handleFileChange('DOCUMENT', e.target.files?.[0] || null)} />}
      {uploading && <Loader width={55} style={{ flex: 1 }} />}
      </div>
    </div>
  );
};

export default TemplateHeaderSection;
