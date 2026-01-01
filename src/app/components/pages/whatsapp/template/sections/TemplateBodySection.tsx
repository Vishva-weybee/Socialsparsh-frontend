import React, { useRef } from 'react';
import { TemplateFormValues } from '../types';

interface Props {
  values: TemplateFormValues;
  setFieldValue: (field: string, value: any) => void;
}

const TemplateBodySection: React.FC<Props> = ({ values, setFieldValue }) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Apply formatting (bold, italic, strikethrough) to selected text
  const applyFormatting = (marker: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = values.body.text.substring(start, end);

    if (!selectedText) return;

    // Check if already formatted
    const beforeStart = start > 0 ? values.body.text[start - 1] : '';
    const afterEnd = end < values.body.text.length ? values.body.text[end] : '';

    let newText;
    if (beforeStart === marker && afterEnd === marker) {
      // Remove formatting
      newText = 
        values.body.text.substring(0, start - 1) +
        selectedText +
        values.body.text.substring(end + 1);
      setFieldValue('body.text', newText);
      setTimeout(() => {
        textarea.setSelectionRange(start - 1, end - 1);
        textarea.focus();
      }, 0);
    } else {
      // Add formatting
      newText = 
        values.body.text.substring(0, start) +
        marker + selectedText + marker +
        values.body.text.substring(end);
      setFieldValue('body.text', newText);
      setTimeout(() => {
        textarea.setSelectionRange(start + 1, end + 1);
        textarea.focus();
      }, 0);
    }
  };

  // Insert next variable at cursor position
  const handleAddVariable = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const usedVars = Array.from(new Set(values.body.text.match(/{{\d+}}/g) || []));

    // Find the next unused variable number
    let nextVarNum = 1;
    while (usedVars.includes(`{{${nextVarNum}}}`)) {
      nextVarNum++;
    }

    const nextVar = `{{${nextVarNum}}}`;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const newText = 
      values.body.text.substring(0, start) +
      nextVar +
      values.body.text.substring(end);

    setFieldValue('body.text', newText);

    // Set cursor position after inserted variable
    setTimeout(() => {
      textarea.setSelectionRange(start + nextVar.length, start + nextVar.length);
      textarea.focus();
    }, 0);
  };

  // Update the sample value for a given variable
  const handleSampleChange = (index: number, sample: string) => {
    const samples = [...(values.body.example || [])];
    samples[index] = sample;
    setFieldValue('body.example', samples);
  };

  // Dynamically extract variables from current text
  const variableMatches = Array.from(
    new Set((values.body.text.match(/{{\d+}}/g) || []))
  ).map((variable) => parseInt(variable.replace(/[{}]/g, '')));

  return (
    <div className="mb-5 whatsAppBody">
      <h5 className="mb-3">Body</h5>
      <div className="mb-3">
        <div className="col-lg-12 fv-row">
          {/* Formatting toolbar */}
          <div className="btn-toolbar mb-2" role="toolbar">
            <div className="btn-group me-2" role="group">
              <button
                type="button"
                className="btn btn-sm btn-light"
                onClick={() => applyFormatting('*')}
                title="Bold"
              >
                <strong>B</strong>
              </button>
              <button
                type="button"
                className="btn btn-sm btn-light"
                onClick={() => applyFormatting('_')}
                title="Italic"
              >
                <em>I</em>
              </button>
              <button
                type="button"
                className="btn btn-sm btn-light"
                onClick={() => applyFormatting('~')}
                title="Strikethrough"
              >
                <s>S</s>
              </button>
            </div>
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            className="form-control"
            rows={8}
            value={values.body.text}
            onChange={(e) => setFieldValue('body.text', e.target.value)}
            placeholder="Enter your message body. Use *bold*, _italic_, ~strikethrough~"
            maxLength={1024}
            style={{
              fontFamily: 'monospace',
              fontSize: '14px',
              whiteSpace: 'pre-wrap'
            }}
          />
          <div className="form-text">
            {values.body.text.length}/1024 characters
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-end mt-2">
          <button
            type="button"
            className="btn btn-light btn-sm"
            onClick={handleAddVariable}
            title="Add variable"
          >
            + Add variable
          </button>
        </div>
      </div>

      {variableMatches.length > 0 && (
        <div className="mb-2">
          <strong>Sample values for variables:</strong>
          {variableMatches.map((variable, index) => (
            <div key={variable} className="d-flex align-items-center mt-1">
              <span className="me-2">{`{{${variable}}}`}</span>
              <input
                type="text"
                className="form-control form-control-sm"
                style={{ width: 200 }}
                value={values.body.example?.[index] || ''}
                onChange={(e) => handleSampleChange(index, e.target.value)}
                placeholder="Sample value"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateBodySection;
