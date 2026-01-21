import React from 'react';
import { useFormContext } from '../../context/FormContext';
import ProgressBar from '../UI/ProgressBar';
import LoadingScreen from '../UI/LoadingScreen';
import Step8Preview from './Step8Preview';

import Step0Photo from './Step0Photo';
import Step1Personal from './Step1Personal';
import Step2Experience from './Step2Experience';
import Step3Education from './Step3Education';
import Step4Skills from './Step4Skills';
import Step5Languages from './Step5Languages';
import Step6Projects from './Step6Projects';
import Step7Review from './Step7Review';

const StepWizard = () => {
    const { currentStep, isSubmitting, pdfUrl, resetForm } = useFormContext();

    if (pdfUrl) {
        return <Step8Preview />;
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <Step0Photo />;
            case 2: return <Step1Personal />;
            case 3: return <Step2Experience />;
            case 4: return <Step3Education />;
            case 5: return <Step4Skills />;
            case 6: return <Step5Languages />;
            case 7: return <Step6Projects />;
            case 8: return <Step7Review />;
            default: return <Step0Photo />;
        }
    };

    return (
        <div>
            {isSubmitting && <LoadingScreen />}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <button
                    onClick={() => {
                        if (window.confirm('Voulez-vous vraiment effacer tout et recommencer ?')) {
                            resetForm();
                        }
                    }}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                    Recommencer à zéro
                </button>
            </div>

            <ProgressBar />
            {renderStep()}
        </div >
    );
};

export default StepWizard;

