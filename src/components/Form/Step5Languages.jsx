import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { languagesSchema } from '../../utils/schemas';
import { useFormContext } from '../../context/FormContext';
import { Plus, Trash2 } from 'lucide-react';

const Step5Languages = () => {
    const { data, updateData, nextStep, prevStep } = useFormContext();

    const { register, control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            langues: data.langues.length > 0 ? data.langues : [{
                langue: "",
                niveau: "Intermédiaire"
            }]
        },
        resolver: zodResolver(languagesSchema)
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "langues"
    });

    const onSubmit = (formData) => {
        updateData(formData);
        nextStep();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Langues</h2>

            {fields.map((field, index) => (
                <div key={field.id} className="grid-2" style={{
                    background: 'var(--background)',
                    padding: '1rem',
                    borderRadius: 'var(--radius)',
                    marginBottom: '1rem',
                    alignItems: 'flex-start'
                }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="label">Langue</label>
                        <input
                            {...register(`langues.${index}.langue`)}
                            className="input"
                            placeholder="Anglais"
                        />
                        {errors.langues?.[index]?.langue && <p className="error-text">{errors.langues[index].langue.message}</p>}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
                        <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                            <label className="label">Niveau</label>
                            <select {...register(`langues.${index}.niveau`)} className="select">
                                <option value="Débutant">Débutant</option>
                                <option value="Intermédiaire">Intermédiaire</option>
                                <option value="Avancé">Avancé</option>
                                <option value="Courant">Courant</option>
                                <option value="Bilingue">Bilingue</option>
                            </select>
                        </div>
                        {fields.length > 1 && (
                            <button type="button" onClick={() => remove(index)} className="btn" style={{ color: 'var(--error-color)', padding: '0.75rem', border: '1px solid var(--border-color)' }}>
                                <Trash2 size={18} />
                            </button>
                        )}
                    </div>
                </div>
            ))}

            <button
                type="button"
                onClick={() => append({ langue: "", niveau: "Intermédiaire" })}
                className="btn btn-secondary"
                style={{ width: '100%', marginBottom: '2rem', borderStyle: 'dashed' }}
            >
                <Plus size={18} style={{ marginRight: '0.5rem' }} /> Ajouter une langue
            </button>

            {errors.langues?.root && (
                <p className="error-text" style={{ marginBottom: '1rem', textAlign: 'center' }}>{errors.langues.root.message}</p>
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

export default Step5Languages;
