import type React from "react"
import { useState } from "react"
import type { TemplateFormValues } from "./types"
import { KTSVG } from "@src/_metronic/helpers/components/KTSVG"

interface VariableExample {
  key: string
  example: string
}

interface TemplatePreviewProps {
  values: TemplateFormValues
  variableExamples?: {
    header: VariableExample[]
    body: VariableExample[]
  }
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ values }) => {
  const [showAllOptions, setShowAllOptions] = useState(false)
  if (!values) return null;

  const formatWhatsAppText = (text: string, samples: string[] = []) => {
    if (!text) return '';
    
    // Step 1: Replace variables with sample values
    let formatted = text.replace(/{{(\d+)}}/g, (_, index) => {
      const sampleIndex = Number.parseInt(index) - 1;
      return samples[sampleIndex] || `{{${index}}}`;
    });

    // Step 2: Escape HTML to prevent XSS
    formatted = formatted
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Step 3: Convert WhatsApp markdown to HTML
    // WhatsApp formatting rules:
    // - Must not start with a space after opening marker
    // - Must not end with a space before closing marker
    // - Must have at least one non-space character
    // - Cannot span across line breaks
    
    // Bold: *text* -> <strong>text</strong>
    // Pattern: * + non-space-non-asterisk-non-newline + optional(any-except-asterisk-newline + non-space-non-asterisk-non-newline) + *
    formatted = formatted.replace(/\*([^\s*\n](?:[^*\n]*[^\s*\n])?)\*/g, '<strong>$1</strong>');
    
    // Italic: _text_ -> <em>text</em>
    formatted = formatted.replace(/_([^\s_\n](?:[^_\n]*[^\s_\n])?)_/g, '<em>$1</em>');
    
    // Strikethrough: ~text~ -> <s>text</s>
    formatted = formatted.replace(/~([^\s~\n](?:[^~\n]*[^\s~\n])?)~/g, '<s>$1</s>');

    // Step 4: Convert line breaks to <br> tags
    formatted = formatted.replace(/\n/g, '<br>');

    return formatted;
  };

  const renderHeader = () => {
    const headerText = values?.header?.format === "TEXT" ? values?.header?.text : ""
    return (
      <>
        {headerText && (
          <div className={"messageText"}>
            <div dangerouslySetInnerHTML={{ __html: formatWhatsAppText(headerText, values?.header?.example) }} />
          </div>
        )}
        {
          values?.header?.example?.[0] && (
            <div className={"messageMedia"}>
              {values?.header?.format == "IMAGE" && <img src={values?.header?.example?.[0]} alt="Header Image" />}
              {values?.header?.format == "VIDEO" && <video src={values?.header?.example?.[0]} controls />}
              {values?.header?.format == "DOCUMENT" && <a href={values?.header?.example?.[0]} target="_blank" rel="noopener noreferrer">Download Document</a>}
              {values?.header?.format == "LOCATION" && <a href={values?.header?.example?.[0]} target="_blank" rel="noopener noreferrer">View Location</a>}
            </div>
          )
        }
      </>
    )
  }

  const renderBody = () => {
    const bodyText = values?.body?.text || ""
    return (
      <>
        {bodyText && (
          <div className={'messageBody'}>
            <div dangerouslySetInnerHTML={{ __html: formatWhatsAppText(bodyText, values.body.example) }} />
          </div>
        )}
      </>
    )
  }

  const renderFooter = () => {
    return (
      <>
        {values?.footer && (
          <div className="text-muted fs-7 mb-2" style={{ fontSize: '12px', color: '#8696a0' }}>
            {values.footer}
          </div>
        )}
        <div className="d-flex justify-content-end">
          <div className={'timestamp'}>
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
        </div>
      </>
    )
  }

  const renderMessageContent = () => {
    return (
      <div className={'messageContainer'}>
        {renderHeader()}
        {renderBody()}
        {renderFooter()}
      </div>
    )
  }

  const renderButtons = () => {
    if (!values?.buttons || values?.buttons.length === 0) return null

    // Only show first 3 buttons in the main view
    const visibleButtons = values.buttons.slice(0, 3)
    const hasMoreButtons = values.buttons.length > 3

    return (
      <div className={'buttonContainer'}>
        {visibleButtons.map((button, index) => (
          <button key={index} className={'button'}>
            {getButtonIcon(button.type, 'svgIcon')}
            {button.text}
          </button>
        ))}

        {hasMoreButtons && (
          <button className={'button'} onClick={() => setShowAllOptions(true)}>
            <KTSVG className={`svg-icon-3`} path="/media/icons/duotune/arrows/arr099.svg" svgClassName={'svgIcon'} />
            See all options
          </button>
        )}
      </div>
    )
  }

  const renderAllOptionsModal = () => {
    if (!showAllOptions) return null;
    return (
      <div className={'modalOverlay'} onClick={() => setShowAllOptions(false)}>
        <div className={'modal'} onClick={(e) => e.stopPropagation()}>
          <div className={'modalHeader'}>
            <button className={`${'closeButton'} btn-close`} type="button" onClick={() => setShowAllOptions(false)} role="button">

            </button>
            <h3>All Options</h3>
          </div>
          <div className={'modalContent'}>
            <div className={'buttonContainer'}>
              {values.buttons.map((button, index) => (
                <button key={index} className={'button'}>
                  {getButtonIcon(button.type)}
                  {button.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const getButtonIcon = (type: string, className = 'svgIcon') => {
    switch (type) {
      case "QUICK_REPLY":
        return <KTSVG className="svg-icon-3" path="/media/icons/duotune/arrows/arr097.svg" svgClassName={className} />
      case "URL":
        return <KTSVG className="svg-icon-3" path="/media/icons/duotune/arrows/arr098.svg" />
      case "PHONE_NUMBER":
        return <KTSVG className="svg-icon-3" path="/media/icons/duotune/arrows/arr101.svg" svgClassName={className} />
      case "FLOW":
        return <FlowIcon />
      case "COPY_CODE":
        return <KTSVG className="svg-icon-3" path="/media/icons/duotune/arrows/arr100.svg" svgClassName={className} />
      default:
        return <KTSVG className="svg-icon-3" path="/media/icons/duotune/arrows/arr097.svg" svgClassName={className} />
    }
  }
  return (
    <>
      <div className={'templatePreview'}>
        <div className={'previewContainer'}>
          <div className={'previewHeader'}>
            <h3>Template Preview</h3>
          </div>
          {renderMessageContent()}
          {renderButtons()}
        </div>
        {renderAllOptionsModal()}
      </div>
    </>
  )
}


const FlowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="#34b7f1" strokeWidth="2" />
    <path d="M8 12H16" stroke="#34b7f1" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 8H16" stroke="#34b7f1" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 16H12" stroke="#34b7f1" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 6L18 18" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default TemplatePreview
