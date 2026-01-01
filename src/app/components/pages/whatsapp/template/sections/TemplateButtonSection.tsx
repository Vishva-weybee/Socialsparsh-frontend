import React, { useState } from 'react';
import { TemplateFormValues, Button, ButtonType, UrlType } from '../types';
import PhoneInput, { CountryData } from 'react-phone-input-2';
import { countryCodes } from '@src/app/helpers/globalVariables';
import { KTSVG } from '@src/_metronic/helpers';

interface Props {
  values: TemplateFormValues;
  setFieldValue: (field: string, value: any) => void;
}

const CTA_TYPES = [
  { value: 'URL', label: 'Visit website', max: 2 },
  { value: 'PHONE_NUMBER', label: 'Call phone number', max: 1 },
  { value: 'COPY_CODE', label: 'Copy offer code', max: 1 },
];

const MAX_TOTAL = 10;
const MAX_QUICK_REPLY = 10;

const initialButtonState: Button = {
  type: 'QUICK_REPLY',
  text: '',
  example: undefined
};

const TemplateButtonSection: React.FC<Props> = ({ values, setFieldValue }) => {
  const [addType, setAddType] = useState<ButtonType | ''>('');
  const [form, setForm] = useState<Button>(initialButtonState);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [error, setError] = useState<string>('');

  // Count buttons by type
  const countByType = (type: ButtonType) => values.buttons.filter(b => b.type === type).length;

  // Validation
  const validate = (btn: Button, idxToIgnore?: number): string => {
    if (!btn.text.trim()) return 'Button text is required.';
    if (btn.text.length > 25) return 'Button text must be 25 characters or less.';
    if (values.buttons.some((b, idx) => b.text === btn.text && idx !== idxToIgnore)) return 'Button text must be unique.';
    if (btn.type === 'URL') {
      if (!btn.urlType) return 'URL type is required.';
      if (!btn.url || !btn.url.trim()) return 'Website URL is required.';
      if (btn.url.length > 2000) return 'Website URL must be 2000 characters or less.';
    }
    if (btn.type === 'PHONE_NUMBER') {
      if (!btn.countryCode) return 'Country code is required.';
      if (!btn.phone_number || !btn.phone_number.trim()) return 'Phone number is required.';
      if (btn.phone_number.length > 20) return 'Phone number must be 20 characters or less.';
    }
    if (btn.type === 'COPY_CODE') {
      if (!btn.offerCodeSample || !btn.offerCodeSample.trim()) return 'Offer code sample is required.';
      if (btn.offerCodeSample.length > 15) return 'Offer code must be 15 characters or less.';
    }
    // Per-type limits
    if (btn.type === 'QUICK_REPLY' && countByType('QUICK_REPLY') >= MAX_QUICK_REPLY && editIdx === null) return 'Maximum 10 quick reply buttons allowed.';
    if (btn.type === 'URL' && countByType('URL') >= 2 && editIdx === null) return 'Maximum 2 website buttons allowed.';
    if (btn.type === 'PHONE_NUMBER' && countByType('PHONE_NUMBER') >= 1 && editIdx === null) return 'Maximum 1 call phone number button allowed.';
    if (btn.type === 'COPY_CODE' && countByType('COPY_CODE') >= 1 && editIdx === null) return 'Maximum 1 copy offer code button allowed.';
    if (values.buttons.length >= MAX_TOTAL && editIdx === null) return 'Maximum 10 buttons allowed.';
    if (btn.type === 'URL' && btn.urlType === 'DYNAMIC') {
      if (!btn.url?.endsWith('{{1}}')) return 'Dynamic URL must end with {{1}}';
      if ((btn.url.match(/{{1}}/g) || []).length > 1) return 'Only one variable {{1}} is allowed in the URL';
      if (!btn.example || btn.example.length === 0) {
        return 'Add the Sample URL';
      }
    }
    return '';
  };

  // Handle add/edit
  const handleSave = () => {
    const err = validate(form, editIdx ?? undefined);
    setError(err);
    if (err) return;
    
    // Transform button data for API - only include relevant fields for each type
    let buttonToSave: Button;
    
    if (form.type === 'QUICK_REPLY') {
      buttonToSave = {
        type: form.type,
        text: form.text
      };
    } else if (form.type === 'URL') {
      buttonToSave = {
        type: form.type,
        text: form.text,
        url: form.url,
        urlType: form.urlType,
        example: form.urlType === 'DYNAMIC' ? form.example : undefined
      };
    } else if (form.type === 'PHONE_NUMBER') {
      // WhatsApp expects: full international number with + sign (e.g., "+918866966980")
      let phoneNumber = form.phone_number || '';
      // Remove all non-digit characters except the leading +
      phoneNumber = phoneNumber.replace(/[^\d+]/g, '');
      // Ensure it starts with +
      if (!phoneNumber.startsWith('+')) {
        phoneNumber = '+' + phoneNumber;
      }
      
      buttonToSave = {
        type: form.type,
        text: form.text,
        countryCode: form.countryCode,
        phone_number: phoneNumber
      };
    } else if (form.type === 'COPY_CODE') {
      // For COPY_CODE buttons, move offerCodeSample to example array
      buttonToSave = {
        type: form.type,
        text: form.text,
        example: form.offerCodeSample ? [form.offerCodeSample] : undefined
      };
    } else {
      buttonToSave = { ...form };
    }
    
    if (editIdx !== null) {
      // Edit
      const updated = [...values.buttons];
      updated[editIdx] = buttonToSave;
      setFieldValue('buttons', updated);
      setEditIdx(null);
    } else {
      // Add
      setFieldValue('buttons', [...values.buttons, buttonToSave]);
    }
    setForm(initialButtonState);
    setAddType('');
    setError('');
  };

  // Handle edit
  const handleEdit = (idx: number) => {
    setEditIdx(idx);
    const buttonToEdit = { ...values.buttons[idx] };
    
    // Transform back from API format to form format
    if (buttonToEdit.type === 'COPY_CODE' && buttonToEdit.example && buttonToEdit.example.length > 0) {
      buttonToEdit.offerCodeSample = buttonToEdit.example[0];
    }
    
    setForm(buttonToEdit);
    setAddType(buttonToEdit.type);
    setError('');
  };

  // Handle remove
  const handleRemove = (idx: number) => {
    const updated = values.buttons.filter((_, i) => i !== idx);
    setFieldValue('buttons', updated);
    setEditIdx(null);
    setForm(initialButtonState);
    setAddType('');
    setError('');
  };

  // Handle move up
  const handleMoveUp = (idx: number) => {
    if (idx === 0) return;
    const updated = [...values.buttons];
    [updated[idx - 1], updated[idx]] = [updated[idx], updated[idx - 1]];
    setFieldValue('buttons', updated);
  };

  // Handle move down
  const handleMoveDown = (idx: number) => {
    if (idx === values.buttons.length - 1) return;
    const updated = [...values.buttons];
    [updated[idx], updated[idx + 1]] = [updated[idx + 1], updated[idx]];
    setFieldValue('buttons', updated);
  };

  // Render dynamic fields
  const renderFields = () => {
    if (!addType) return null;
    return (
      <div className="row mb-3 align-items-end">
        <div className="col-lg-3">
          <label className="form-label">Button Text</label>
          <input
            type="text"
            className="form-control"
            value={form.text}
            onChange={e => setForm({ ...form, text: e.target.value })}
            onKeyPress={e => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSave();
              }
            }}
            maxLength={25}
            placeholder={addType === 'COPY_CODE' ? 'e.g., Copy offer code, Get discount' : 'Enter button text'}
          />
        </div>
        {addType === 'URL' && (
          <>
            <div className="col-lg-2 mt-3 mt-lg-0">
              <label className="form-label">URL Type</label>
              <select
                className="form-select"
                value={form.urlType || ''}
                onChange={e => {
                  const urlType = e.target.value as UrlType;
                  let url = form.url || '';
                  if (urlType === 'DYNAMIC') {
                    // Remove any existing {{1}} and append at the end
                    url = url.replace(/{{1}}/g, '').replace(/\/?$/, ''); // Remove trailing slash
                    url = url + '/{{1}}';
                  } else {
                    url = url.replace(/{{1}}/g, '');
                  }
                  setForm({ 
                    ...form, 
                    urlType, 
                    url, 
                    example: urlType === 'DYNAMIC' ? [] : undefined 
                  });
                }}
              >
                <option value="">Select</option>
                <option value="STATIC">Static</option>
                <option value="DYNAMIC">Dynamic</option>
              </select>
            </div>
            <div className="col-lg-4 mt-3 mt-lg-0">
              <label className="form-label">Website URL</label>
              <input
                type="text"
                className="form-control"
                value={form.url || ''}
                onChange={e => setForm({ ...form, url: e.target.value })}
                onKeyPress={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSave();
                  }
                }}
                maxLength={2000}
                placeholder="https://www.example.com"
              />
            </div>
          </>
        )}
        {addType === 'PHONE_NUMBER' && (
          <>
            <div className="col-lg-2 flex-grow-1 mt-3 mt-lg-0">
              <div className="col-lg-6 w-100">
                <label className="form-label">Phone number</label>
                <PhoneInput
                  onlyCountries={countryCodes}
                  country={form.countryCode?.split(' ')[0].toLowerCase() || 'in'}
                  value={form.phone_number || ''}
                  onChange={(phone, data : CountryData) => {
                    const dialCode = data?.dialCode;
                    const newCountryCode = `${data?.countryCode?.toUpperCase()} +${dialCode}`;
                    setForm({
                      ...form,
                      phone_number: phone,
                      countryCode: newCountryCode,
                    });
                  }}
                  inputClass={`form-control bg-transparent ${error && !form.phone_number ? 'is-invalid' : 'input-mobile'}`}
                  inputStyle={{
                    width: "100%",
                    padding: "0.7rem 0.75rem 0.7rem 60px",
                    border: `1px solid ${error && !form.phone_number
                      ? "var(--bs-form-invalid-border-color)"
                      : "var(--kt-input-border-color)"
                      }`,
                    color: "var(--kt-input-color)",
                    fontSize: "1.1rem",
                    fontFamily: `var(--bs-body-font-family)`,
                  }}
                  placeholder="Mobile Number"
                />
              </div>

            </div>
          </>
        )}
        {addType === 'COPY_CODE' && (
          <div className="col-lg-4 mt-3 mt-lg-0">
            <label className="form-label">Offer code</label>
            <input
              type="text"
              className="form-control"
              value={form.offerCodeSample || ''}
              onChange={e => setForm({ ...form, offerCodeSample: e.target.value })}
              onKeyPress={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSave();
                }
              }}
              maxLength={15}
              placeholder="Enter sample"
            />
          </div>
        )}
        {addType === 'URL' && form.urlType === 'DYNAMIC' && form.url && (
          <div className="col-lg-12 mt-2">
            <div className="mb-1 fw-bold">Add sample URL</div>
            <div className="mb-1 text-muted" style={{ fontSize: 13 }}>
              To help us review your message template, please add example website URL. Do not use real customer information.
            </div>
            <div className="d-flex align-items-center mb-1">
              <span className="me-2">{'{{1}}'}</span>
              <input
                type="text"
                className="form-control"
                style={{ maxWidth: 400 }}
                value={form.example?.[0] || ''}
                onChange={e => setForm({
                  ...form,
                  example: [e.target.value]
                })}
                onKeyPress={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSave();
                  }
                }}
                placeholder="Enter sample URL"
              />
            </div>
            {(!form.example || form.example.length === 0) && (
              <div className="alert alert-danger py-2 mt-2">Add the Sample URL</div>
            )}
          </div>
        )}
        <div className="col-lg-2 mt-3 mt-lg-0">
          <button type="button" className="btn btn-primary w-100" onClick={handleSave}>
            {editIdx !== null ? 'Save' : 'Add'}
          </button>
        </div>
        <div className="col-lg-12 mt-2">
          {error && <div className="alert alert-danger py-2 mb-0">{error}</div>}
        </div>
      </div>
    );
  };

  // Dropdown for add button
  const renderAddDropdown = () => (
    <div className="mb-3">
      <div className="dropdown">
        <button
          className="btn btn-outline-secondary dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          + Add button
        </button>
        <ul className="dropdown-menu">
          <li>
            <button
              className="dropdown-item"
              onClick={() => {
                setAddType('QUICK_REPLY');
                setForm({ type: 'QUICK_REPLY', text: '' });
                setEditIdx(null);
                setError('');
              }}
              disabled={countByType('QUICK_REPLY') >= MAX_QUICK_REPLY || values.buttons.length >= MAX_TOTAL}
              type='button'
            >
              Quick Reply
            </button>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li className="dropdown-header">Call to action buttons</li>
          {CTA_TYPES.map(cta => (
            <li key={cta.value}>
              <button
                className="dropdown-item"
                onClick={() => {
                  setAddType(cta.value as ButtonType);
                  setForm({ type: cta.value as ButtonType, text: '' });
                  setEditIdx(null);
                  setError('');
                }}
                type='button'
                disabled={countByType(cta.value as ButtonType) >= cta.max || values.buttons.length >= MAX_TOTAL}
              >
                {cta.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="mb-5">
      <h5 className="mb-1">Buttons</h5>
      <div className="mb-2 text-muted fs-7" style={{ fontSize: 14 }}>
        Create buttons that let customers respond to your message or take action. You can add up to 10 buttons. If you add more than 3 buttons, they will appear in a list.
      </div>
      {renderAddDropdown()}
      {renderFields()}
      <div className="mt-3">
        {values.buttons.length > 0 && (
          <ul className="list-group">
            {values.buttons.map((btn, idx) => (
              <li key={idx} className="list-group-item d-flex align-items-center justify-content-between">
                <div>
                  <span className="badge bg-secondary me-2">{btn.type === 'QUICK_REPLY' ? 'Quick Reply' : btn.type === 'URL' ? 'Visit website' : btn.type === 'PHONE_NUMBER' ? 'Call phone' : 'Copy offer code'}</span>
                  <span>{btn.text}</span>
                  {btn.type === 'URL' && <span className="ms-2 text-muted">({btn.urlType}) {btn.url}</span>}
                  {btn.type === 'PHONE_NUMBER' && <span className="ms-2 text-muted">({btn.countryCode}) {btn.phone_number}</span>}
                  {btn.type === 'COPY_CODE' && <span className="ms-2 text-muted">Sample: {btn.example?.[0] || btn.offerCodeSample}</span>}
                </div>
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-sm btn-icon btn-light-primary" 
                    type='button' 
                    onClick={() => handleEdit(idx)}
                    title="Edit"
                  >
                    <KTSVG path="/media/icons/duotune/art/art005.svg" className="svg-icon-3" />
                  </button>
                  <button 
                    className="btn btn-sm btn-icon btn-light-danger" 
                    type='button' 
                    onClick={() => handleRemove(idx)}
                    title="Remove"
                  >
                    <KTSVG path="/media/icons/duotune/general/gen027.svg" className="svg-icon-3" />
                  </button>
                  {idx > 0 && (
                    <button 
                      className="btn btn-sm btn-icon btn-light-secondary" 
                      type='button' 
                      onClick={() => handleMoveUp(idx)}
                      title="Move Up"
                    >
                      <KTSVG path="/media/icons/duotune/arrows/arr066.svg" className="svg-icon-3" />
                    </button>
                  )}
                  {idx < values.buttons.length - 1 && (
                    <button 
                      className="btn btn-sm btn-icon btn-light-secondary" 
                      type='button' 
                      onClick={() => handleMoveDown(idx)}
                      title="Move Down"
                    >
                      <KTSVG path="/media/icons/duotune/arrows/arr065.svg" className="svg-icon-3" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TemplateButtonSection; 
