import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { experienceSchema } from '../../utils/schemas';
import { useFormContext } from '../../context/FormContext';
import { Plus, Trash2 } from 'lucide-react';

import AIAssistantButton from '../UI/AIAssistantButton';

const Step2Experience = () => {
    const { data, updateData, nextStep, prevStep } = useFormContext();

    const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            experiences: data.experiences.length > 0 ? data.experiences : [{
                entreprise: "",
                poste_experience: "",
                date_debut: "",
                date_fin: "",
                description_experience: "",
                current: false
            }]
        },
        resolver: zodResolver(experienceSchema)
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "experiences"
    });

    const onSubmit = (formData) => {
        updateData(formData);
        nextStep();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Expériences Professionnelles</h2>

            {fields.map((field, index) => (
                <div key={field.id} style={{
                    background: 'var(--background)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius)',
                    marginBottom: '1.5rem',
                    position: 'relative'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Expérience {index + 1}</h3>
                        {fields.length > 1 && (
                            <button type="button" onClick={() => remove(index)} className="btn" style={{ color: 'var(--error-color)', padding: '0.25rem' }}>
                                <Trash2 size={18} />
                            </button>
                        )}
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="label">Entreprise *</label>
                            <input
                                {...register(`experiences.${index}.entreprise`)}
                                className="input"
                                placeholder="Google"
                            />
                            {errors.experiences?.[index]?.entreprise && <p className="error-text">{errors.experiences[index].entreprise.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="label">Poste *</label>
                            <input
                                {...register(`experiences.${index}.poste_experience`)}
                                className="input"
                                placeholder="Product Manager"
                            />
                            {errors.experiences?.[index]?.poste_experience && <p className="error-text">{errors.experiences[index].poste_experience.message}</p>}
                        </div>
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="label">Date de début *</label>
                            <input
                                type="month"
                                {...register(`experiences.${index}.date_debut`)}
                                className="input"
                            />
                            {errors.experiences?.[index]?.date_debut && <p className="error-text">{errors.experiences[index].date_debut.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="label">Date de fin</label>
                            <input
                                type="month"
                                {...register(`experiences.${index}.date_fin`)}
                                className="input"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label">Description *</label>
                        <textarea
                            {...register(`experiences.${index}.description_experience`)}
                            className="textarea"
                            rows={4}
                            placeholder="Décrivez vos missions..."
                        />
                        <div style={{ marginTop: '5px' }}>
                            <AIAssistantButton
                                textToImprove={watch(`experiences.${index}.description_experience`)}
                                onImprove={(newText) => setValue(`experiences.${index}.description_experience`, newText)}
                                fieldLabel="cette expérience"
                            />
                        </div>
                        {errors.experiences?.[index]?.description_experience && <p className="error-text">{errors.experiences[index].description_experience.message}</p>}
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() => append({ entreprise: "", poste_experience: "", date_debut: "", date_fin: "", description_experience: "" })}
                className="btn btn-secondary"
                style={{ width: '100%', marginBottom: '2rem', borderStyle: 'dashed' }}
            >
                <Plus size={18} style={{ marginRight: '0.5rem' }} /> Ajouter une expérience
            </button>

            {errors.experiences?.root && (
                <p className="error-text" style={{ marginBottom: '1rem', textAlign: 'center' }}>{errors.experiences.root.message}</p>
            )}

            <div className="button-group">
                <button type="button" onClick={prevStep} className="btn btn-secondary">
                    Précédent
                </button>
                <button type="submit" className="btn btn-primary">
                    Suivant
                </button>
            </div>
        </form>
    );
};

export default Step2Experience;
