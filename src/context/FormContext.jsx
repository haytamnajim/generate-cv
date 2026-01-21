import { createContext, useContext, useState, useEffect } from 'react';

const FormContext = createContext();

export const useFormContext = () => {
    return useContext(FormContext);
};

export const FormProvider = ({ children }) => {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('cv_form_data');
        return saved ? JSON.parse(saved) : {
            photoBase64: "",
            prenom: "",
            nom: "",
            email: "",
            telephone: "",
            localisation: "",
            poste: "",
            resume: "",
            experiences: [],
            education: [],
            competences: [],
            langues: [],
            projets: [],
            template: "modern"
        };
    });

    const [currentStep, setCurrentStep] = useState(() => {
        const savedStep = localStorage.getItem('cv_form_step');
        return savedStep ? parseInt(savedStep, 10) : 1;
    });

    const totalSteps = 8;

    // Save to localStorage whenever data or step changes
    useEffect(() => {
        localStorage.setItem('cv_form_data', JSON.stringify(data));
        localStorage.setItem('cv_form_step', currentStep.toString());
    }, [data, currentStep]);

    const updateData = (newData) => {
        setData(prev => ({ ...prev, ...newData }));
    };

    const nextStep = () => {
        setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    };

    const prevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [pdfUrl, setPdfUrl] = useState(null);

    const submitForm = async () => {
        setIsSubmitting(true);
        setPdfUrl(null); // Reset previous PDF if any
        try {
            console.log("Submitting data:", data);
            // Webhook URL for n8n
            const WEBHOOK_URL = "https://primary-needlessly-dinosaur.ngrok-free.app/webhook-test/cv-generator-endpoint";

            // Format data for n8n
            const formattedData = {
                name: `${data.prenom} ${data.nom}`,
                email: data.email,
                phone: data.telephone,
                photo: data.photoBase64 || "",
                summary: data.resume,
                location: data.localisation,
                position: data.poste,
                experience: data.experiences,
                education: data.education,
                skills: data.competences,
                languages: data.langues,
                projects: data.projets,
                template: data.template
            };

            console.log("Formatted data for n8n:", formattedData);

            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formattedData)
            });

            if (!response.ok) {
                let errorMessage = `Erreur serveur: ${response.status}`;
                try {
                    const errorJson = await response.json();
                    errorMessage = errorJson.message || errorJson.error || errorMessage;
                } catch (e) {
                    const errorText = await response.text();
                    errorMessage = `${errorMessage} - ${errorText}`;
                }
                throw new Error(errorMessage);
            }

            // Handle Blob response
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            console.log("PDF generated at:", url);
            setPdfUrl(url);

            // alert(`CV généré avec succès !`); 
        } catch (error) {
            console.error("Erreur lors de l'envoi:", error);
            alert(`Oups ! Une erreur est survenue : ${error.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        const initialData = {
            photoBase64: "",
            prenom: "",
            nom: "",
            email: "",
            telephone: "",
            localisation: "",
            poste: "",
            resume: "",
            experiences: [],
            education: [],
            competences: [],
            langues: [],
            projets: [],
            template: "modern"
        };
        setData(initialData);
        setCurrentStep(1);
        setPdfUrl(null);
        localStorage.removeItem('cv_form_data');
        localStorage.removeItem('cv_form_step');
    };

    return (
        <FormContext.Provider value={{
            data,
            currentStep,
            totalSteps,
            isSubmitting,
            pdfUrl,
            updateData,
            nextStep,
            prevStep,
            submitForm,
            resetForm
        }}>
            {children}
        </FormContext.Provider>
    );
};
