import React, { useState } from 'react';
import FunnelLayout from './components/FunnelLayout';
import StepIntro from './components/StepIntro';
import StepBudget from './components/StepBudget';
import StepPackage from './components/StepPackage';
import StepInfo from './components/StepInfo';
import StepAgreement from './components/StepAgreement';
import StepComplete from './components/StepComplete';
import { submitApplication } from './services/airtable';

const STEPS = [
  'intro',
  'budget',
  'package',
  'info',
  'agreement',
  'complete'
];

function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState({
    budget: null,
    package: null,
    campName: '',
    contact: '',
    email: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = () => setCurrentStepIndex(prev => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStepIndex(prev => Math.max(prev - 1, 0));

  const updateFormData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const currentStep = STEPS[currentStepIndex];

  // Logic to skip package step if budget is custom
  const handleBudgetSelect = (budget) => {
    updateFormData({ budget, package: null }); // Reset package when budget changes
    if (budget === 'custom') {
      // Skip package step
      setCurrentStepIndex(STEPS.indexOf('info'));
    } else {
      nextStep();
    }
  };

  const handlePackageSelect = (pkg) => {
    updateFormData({ package: pkg });
    nextStep();
  };

  const handleInfoSubmit = (infoData) => {
    updateFormData(infoData);
    nextStep();
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      await submitApplication(formData);
      nextStep(); // Go to complete step
    } catch (error) {
      alert('신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Determine Back Button Logic
  const handleBack = () => {
    if (currentStep === 'info' && formData.budget === 'custom') {
      setCurrentStepIndex(STEPS.indexOf('budget'));
    } else {
      prevStep();
    }
  };

  let stepContent;
  let title = '';

  switch (currentStep) {
    case 'intro':
      stepContent = <StepIntro onNext={nextStep} />;
      break;
    case 'budget':
      title = '예산을 선택해주세요';
      stepContent = <StepBudget onNext={handleBudgetSelect} />;
      break;
    case 'package':
      title = '패키지를 선택해주세요';
      stepContent = (
        <StepPackage
          budget={formData.budget}
          onNext={handlePackageSelect}
          onBack={handleBack}
        />
      );
      break;
    case 'info':
      title = '캠핑장 정보를\n입력해주세요';
      stepContent = (
        <StepInfo
          data={formData}
          onNext={handleInfoSubmit}
          onBack={handleBack}
        />
      );
      break;
    case 'agreement':
      title = '마지막으로\n약관에 동의해주세요';
      stepContent = (
        <StepAgreement
          onNext={handleFinalSubmit}
          onBack={handleBack}
          isSubmitting={isSubmitting}
        />
      );
      break;
    case 'complete':
      stepContent = <StepComplete />;
      break;
    default:
      stepContent = <div>Error</div>;
  }

  return (
    <FunnelLayout
      step={currentStepIndex}
      totalSteps={STEPS.length - 1}
      title={title}
      showProgressBar={currentStep !== 'intro' && currentStep !== 'complete'}
    >
      {stepContent}
    </FunnelLayout>
  );
}

export default App;
