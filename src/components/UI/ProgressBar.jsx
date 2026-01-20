import React from 'react';
import { useFormContext } from '../../context/FormContext';
import { Check } from 'lucide-react';

const ProgressBar = () => {
    const { currentStep, totalSteps } = useFormContext();

    const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

    return (
        <div className="step-indicator">
            <div
                className="step-progress"
                style={{ width: `${progressPercentage}%` }}
            ></div>

            {Array.from({ length: totalSteps }).map((_, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isCompleted = stepNumber < currentStep;

                return (
                    <div
                        key={stepNumber}
                        className={`step-dot ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    >
                        {isCompleted ? <Check size={16} /> : stepNumber}
                    </div>
                );
            })}
        </div>
    );
};

export default ProgressBar;
