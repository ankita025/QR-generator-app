import React, { useState } from 'react';
import QRStep1Type    from './QRStep1Type';
import QRStep2Content from './QRStep2Content';
import QRStep3Design  from './QRStep3Design';

const STEPS = [
  { number: 1, label: 'Type of QR code' },
  { number: 2, label: 'Content'         },
  { number: 3, label: 'QR Design'       }
];

const QRWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [qrType,      setQrType]      = useState('url');
  const [formData,    setFormData]    = useState({});
  const [design,      setDesign]      = useState({
    fgColor:        '#000000',
    bgColor:        '#ffffff',
    gradientFrom:   '#000000',
    gradientTo:     '#0284c7',
    useGradient:    false,
    transparentBg:  false,
    dotStyle:       'rounded',
    cornerStyle:    'extra-rounded',
    cornerDotStyle: 'dot',
    cornerColor:    '#000000',
    cornerDotColor: '#000000',
    errorLevel:     'M',
    size:           300,
    margin:         2,
    logo:           '',
    frameStyle:     'none',
    frameLabel:     'Scan Me',
    frameBg:        '#0284c7',
    frameColor:     '#ffffff',
    qrName:         ''
  });

  const goNext = () => setCurrentStep(s => Math.min(s + 1, 3));
  const goBack = () => setCurrentStep(s => Math.max(s - 1, 1));

  return (
    <div>

      {/* ── Step Indicator ── */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        marginBottom:   '40px',
        gap:            '0',
        flexWrap:       'wrap'
      }}>
        {STEPS.map((step, idx) => (
          <React.Fragment key={step.number}>

            {/* Step Circle + Label */}
            <div style={{
              display:    'flex',
              alignItems: 'center',
              gap:        '10px'
            }}>
              {/* Circle */}
              <div style={{
                width:          '36px',
                height:         '36px',
                borderRadius:   '50%',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                fontWeight:     '700',
                fontSize:       '14px',
                background:     currentStep > step.number
                  ? 'linear-gradient(135deg, #4ade80, #22c55e)'
                  : currentStep === step.number
                    ? 'linear-gradient(135deg, #0284c7, #0ea5e9)'
                    : 'rgba(255,255,255,0.08)',
                color:          currentStep >= step.number ? 'white' : '#64748b',
                boxShadow:      currentStep >= step.number
                  ? currentStep > step.number
                    ? '0 4px 12px rgba(74,222,128,0.4)'
                    : '0 4px 12px rgba(2,132,199,0.4)'
                  : 'none',
                transition:     'all 0.3s',
                flexShrink:     0
              }}>
                {currentStep > step.number ? '✓' : step.number}
              </div>

              {/* Label */}
              <span style={{
                fontSize:   '14px',
                fontWeight: '600',
                color:      currentStep >= step.number ? 'white' : '#64748b',
                transition: 'all 0.3s',
                whiteSpace: 'nowrap'
              }}>
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {idx < STEPS.length - 1 && (
              <div style={{
                flex:       1,
                height:     '2px',
                background: currentStep > step.number
                  ? 'linear-gradient(90deg, #22c55e, #0284c7)'
                  : 'rgba(255,255,255,0.08)',
                margin:     '0 16px',
                transition: 'all 0.3s',
                maxWidth:   '80px',
                minWidth:   '20px'
              }} />
            )}

          </React.Fragment>
        ))}
      </div>

      {/* ── Step Content ── */}
      {currentStep === 1 && (
        <QRStep1Type
          qrType={qrType}
          onTypeChange={setQrType}
          onNext={goNext}
        />
      )}

      {currentStep === 2 && (
        <QRStep2Content
          qrType={qrType}
          formData={formData}
          onFormChange={setFormData}
          onNext={goNext}
          onBack={goBack}
          design={design}
          onDesignChange={setDesign}
        />
      )}

      {currentStep === 3 && (
        <QRStep3Design
          qrType={qrType}
          formData={formData}
          design={design}
          onDesignChange={setDesign}
          onBack={goBack}
        />
      )}

    </div>
  );
};

export default QRWizard;