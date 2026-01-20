import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { educationSchema } from '../../utils/schemas';
import { useFormContext } from '../../context/FormContext';
import { Plus, Trash2 } from 'lucide-react';

const Step3Education = () => {
    const { data, updateData, nextStep, prevStep } = useFormContext();

    const { register, control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            education: data.education.length > 0 ? data.education : [{
                ecole: "",
                diplome: "",
                annee_debut: "",
                annee_fin: ""
            }]
        },
        resolver: zodResolver(educationSchema)
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "education"
    });

    const onSubmit = (formData) => {
        updateData(formData);
        nextStep();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Formation & Diplômes</h2>

            {fields.map((field, index) => (
                <div key={field.id} style={{
                    background: 'var(--background)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius)',
                    marginBottom: '1.5rem',
                    position: 'relative'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Formation {index + 1}</h3>
                        {fields.length > 1 && (
                            <button type="button" onClick={() => remove(index)} className="btn" style={{ color: 'var(--error-color)', padding: '0.25rem' }}>
                                <Trash2 size={18} />
                            </button>
                        )}
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="label">École / Université *</label>
                            <input
                                {...register(`education.${index}.ecole`)}
                                className="input"
                                placeholder="Sorbonne Université"
                            />
                            {errors.education?.[index]?.ecole && <p className="error-text">{errors.education[index].ecole.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="label">Diplôme *</label>
                            <input
                                {...register(`education.${index}.diplome`)}
                                className="input"
                                placeholder="Master Informatique"
                            />
                            {errors.education?.[index]?.diplome && <p className="error-text">{errors.education[index].diplome.message}</p>}
                        </div>
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="label">Année début *</label>
                            <input
                                type="number"
                                {...register(`education.${index}.annee_debut`)}
                                className="input"
                                placeholder="2018"
                            />
                            {errors.education?.[index]?.annee_debut && <p className="error-text">{errors.education[index].annee_debut.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="label">Année fin *</label>
                            <input
                                type="number"
                                {...register(`education.${index}.annee_fin`)}
                                className="input"
                                placeholder="2020"
                            />
                            {errors.education?.[index]?.annee_fin && <p className="error-text">{errors.education[index].annee_fin.message}</p>}
                        </div>
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() => append({ ecole: "", diplome: "", annee_debut: "", annee_fin: "" })}
                className="btn btn-secondary"
                style={{ width: '100%', marginBottom: '2rem', borderStyle: 'dashed' }}
            >
                <Plus size={18} style={{ marginRight: '0.5rem' }} /> Ajouter une formation
            </button>

            {errors.education?.root && (
                <p className="error-text" style={{ marginBottom: '1rem', textAlign: 'center' }}>{errors.education.root.message}</p>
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

export default Step3Education;
