import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { personalSchema } from '../../utils/schemas';
import { useFormContext } from '../../context/FormContext';

import AIAssistantButton from '../UI/AIAssistantButton';

const Step1Personal = () => {
    const { data, updateData, nextStep } = useFormContext();

    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            prenom: data.prenom,
            nom: data.nom,
            email: data.email,
            telephone: data.telephone,
            localisation: data.localisation,
            poste: data.poste,
            resume: data.resume
        },
        resolver: zodResolver(personalSchema)
    });

    const onSubmit = (formData) => {
        updateData(formData);
        nextStep();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Informations Personnelles</h2>

            <div className="grid-2">
                <div className="form-group">
                    <label className="label">Prénom *</label>
                    <input
                        {...register('prenom')}
                        className={`input ${errors.prenom ? 'error-border' : ''}`}
                        placeholder="Jean"
                    />
                    {errors.prenom && <p className="error-text">{errors.prenom.message}</p>}
                </div>

                <div className="form-group">
                    <label className="label">Nom *</label>
                    <input
                        {...register('nom')}
                        className={`input ${errors.nom ? 'error-border' : ''}`}
                        placeholder="Dupont"
                    />
                    {errors.nom && <p className="error-text">{errors.nom.message}</p>}
                </div>
            </div>

            <div className="grid-2">
                <div className="form-group">
                    <label className="label">Email *</label>
                    <input
                        {...register('email')}
                        className={`input ${errors.email ? 'error-border' : ''}`}
                        placeholder="jean.dupont@example.com"
                    />
                    {errors.email && <p className="error-text">{errors.email.message}</p>}
                </div>

                <div className="form-group">
                    <label className="label">Téléphone *</label>
                    <input
                        {...register('telephone')}
                        className={`input ${errors.telephone ? 'error-border' : ''}`}
                        placeholder="06 12 34 56 78"
                    />
                    {errors.telephone && <p className="error-text">{errors.telephone.message}</p>}
                </div>
            </div>

            <div className="grid-2">
                <div className="form-group">
                    <label className="label">Ville / Pays *</label>
                    <input
                        {...register('localisation')}
                        className={`input ${errors.localisation ? 'error-border' : ''}`}
                        placeholder="Paris, France"
                    />
                    {errors.localisation && <p className="error-text">{errors.localisation.message}</p>}
                </div>

                <div className="form-group">
                    <label className="label">Poste recherché *</label>
                    <input
                        {...register('poste')}
                        className={`input ${errors.poste ? 'error-border' : ''}`}
                        placeholder="Développeur Fullstack"
                    />
                    {errors.poste && <p className="error-text">{errors.poste.message}</p>}
                </div>
            </div>

            <div className="form-group">
                <label className="label">Résumé professionnel *</label>
                <textarea
                    {...register('resume')}
                    className={`textarea ${errors.resume ? 'error-border' : ''}`}
                    rows={5}
                    placeholder="Présentez-vous en quelques lignes..."
                />
                <div style={{ marginTop: '5px' }}>
                    <AIAssistantButton
                        textToImprove={watch('resume')}
                        onImprove={(newText) => setValue('resume', newText)}
                        fieldLabel="le résumé"
                    />
                </div>
                {errors.resume && <p className="error-text">{errors.resume.message}</p>}
            </div>

            <div className="button-group" style={{ justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary">
                    Suivant
                </button>
            </div>
        </form>
    );
};

export default Step1Personal;
