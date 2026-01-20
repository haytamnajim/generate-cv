import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectsSchema } from '../../utils/schemas';
import { useFormContext } from '../../context/FormContext';
import { Plus, Trash2 } from 'lucide-react';

const Step6Projects = () => {
    const { data, updateData, nextStep, prevStep } = useFormContext();

    const { register, control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            projets: data.projets
        },
        resolver: zodResolver(projectsSchema)
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "projets"
    });

    const onSubmit = (formData) => {
        updateData(formData);
        nextStep();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Projets & Certifications (Optionnel)</h2>

            {fields.map((field, index) => (
                <div key={field.id} style={{
                    background: 'var(--background)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius)',
                    marginBottom: '1.5rem',
                    position: 'relative'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Projet {index + 1}</h3>
                        <button type="button" onClick={() => remove(index)} className="btn" style={{ color: 'var(--error-color)', padding: '0.25rem' }}>
                            <Trash2 size={18} />
                        </button>
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label className="label">Titre *</label>
                            <input
                                {...register(`projets.${index}.titre`)}
                                className="input"
                                placeholder="Portfolio Personnel"
                            />
                            {errors.projets?.[index]?.titre && <p className="error-text">{errors.projets[index].titre.message}</p>}
                        </div>

                        <div className="form-group">
                            <label className="label">Lien (Optionnel)</label>
                            <input
                                {...register(`projets.${index}.lien`)}
                                className="input"
                                placeholder="https://github.com/..."
                            />
                            {errors.projets?.[index]?.lien && <p className="error-text">{errors.projets[index].lien.message}</p>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label">Description *</label>
                        <textarea
                            {...register(`projets.${index}.description`)}
                            className="textarea"
                            rows={3}
                            placeholder="Détails du projet..."
                        />
                        {errors.projets?.[index]?.description && <p className="error-text">{errors.projets[index].description.message}</p>}
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() => append({ titre: "", description: "", lien: "" })}
                className="btn btn-secondary"
                style={{ width: '100%', marginBottom: '2rem', borderStyle: 'dashed' }}
            >
                <Plus size={18} style={{ marginRight: '0.5rem' }} /> Ajouter un projet
            </button>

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

export default Step6Projects;
