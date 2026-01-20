import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { skillsSchema } from '../../utils/schemas';
import { useFormContext } from '../../context/FormContext';
import { X } from 'lucide-react';

const Step4Skills = () => {
    const { data, updateData, nextStep, prevStep } = useFormContext();
    const [currentSkill, setCurrentSkill] = useState("");

    const { setValue, watch, trigger, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            competences: data.competences
        },
        resolver: zodResolver(skillsSchema)
    });

    const competences = watch("competences");

    const addSkill = (e) => {
        e.preventDefault();
        if (currentSkill.trim() && !competences.includes(currentSkill.trim())) {
            const newSkills = [...competences, currentSkill.trim()];
            setValue("competences", newSkills);
            setCurrentSkill("");
            trigger("competences");
        }
    };

    const removeSkill = (skillToRemove) => {
        const newSkills = competences.filter(skill => skill !== skillToRemove);
        setValue("competences", newSkills);
        trigger("competences");
    };

    const onSubmit = (formData) => {
        updateData(formData);
        nextStep();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill(e);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Compétences Techniques</h2>

            <div className="form-group">
                <label className="label">Ajouter une compétence</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        value={currentSkill}
                        onChange={(e) => setCurrentSkill(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="input"
                        placeholder="Ex: React, Python, Gestion de projet..."
                    />
                    <button type="button" onClick={addSkill} className="btn btn-secondary">
                        Ajouter
                    </button>
                </div>
                {errors.competences && <p className="error-text">{errors.competences.message}</p>}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {competences.map((skill, index) => (
                    <span key={index} style={{
                        background: 'var(--primary-color)',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '999px',
                        fontSize: '0.875rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                    }}>
                        {skill}
                        <button type="button" onClick={() => removeSkill(skill)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, display: 'flex' }}>
                            <X size={14} />
                        </button>
                    </span>
                ))}
                {competences.length === 0 && (
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Aucune compétence ajoutée</p>
                )}
            </div>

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

export default Step4Skills;
