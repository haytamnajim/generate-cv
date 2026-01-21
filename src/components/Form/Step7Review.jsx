import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import JobMatcher from '../UI/JobMatcher';

const Step7Review = () => {
    const { data, updateData, prevStep, submitForm } = useFormContext();
    const [confirmed, setConfirmed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleTemplateChange = (e) => {
        updateData({ template: e.target.value });
    };

    const handleSubmit = async () => {
        if (!confirmed) return;
        setIsSubmitting(true);
        await submitForm();
        setIsSubmitting(false);
    };

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Validation Finale</h2>

            <div style={{ background: 'var(--background)', padding: '1.5rem', borderRadius: 'var(--radius)', marginBottom: '2rem', maxHeight: '400px', overflowY: 'auto' }}>
                <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Récapitulatif</h3>

                {data.photoBase64 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div className="review-photo">
                            <img src={data.photoBase64} alt="Photo de profil" />
                        </div>
                        <div>
                            <p><strong>Nom :</strong> {data.prenom} {data.nom}</p>
                            <p><strong>Poste :</strong> {data.poste}</p>
                        </div>
                    </div>
                )}

                {!data.photoBase64 && (
                    <>
                        <p><strong>Nom :</strong> {data.prenom} {data.nom}</p>
                        <p><strong>Poste :</strong> {data.poste}</p>
                    </>
                )}
                <p><strong>Email :</strong> {data.email}</p>

                <div style={{ marginTop: '1rem' }}>
                    <strong>Expériences :</strong> {data.experiences.length}
                </div>
                <div style={{ marginTop: '0.5rem' }}>
                    <strong>Formations :</strong> {data.education.length}
                </div>

                {/* Job Match Analysis */}
                <JobMatcher />

                <div className="form-group" style={{ marginBottom: '2rem' }}>
                    <label className="label">Modèle de CV</label>
                    <select
                        value={data.template || "modern"}
                        onChange={handleTemplateChange}
                        className="input"
                        style={{ cursor: 'pointer' }}
                    >
                        <option value="modern">Moderne (Standard)</option>
                        <option value="classic">Classique</option>
                        <option value="minimalist">Minimaliste</option>
                        <option value="creative">Créatif</option>
                    </select>
                    <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                        Le design choisi sera appliqué à votre PDF.
                    </p>
                </div>
                <div style={{ marginTop: '0.5rem' }}>
                    <strong>Compétences :</strong> {data.competences.length > 0 ? data.competences.join(', ') : 'Aucune'}
                </div>
            </div>

            <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                    <input
                        type="checkbox"
                        checked={confirmed}
                        onChange={(e) => setConfirmed(e.target.checked)}
                        style={{ width: '1.25rem', height: '1.25rem' }}
                    />
                    Je confirme que les informations fournies sont correctes.
                </label>
            </div>

            <div className="button-group">
                <button type="button" onClick={prevStep} className="btn btn-secondary" disabled={isSubmitting}>
                    Précédent
                </button>
                <button
                    type="button"
                    onClick={handleSubmit}
                    className="btn btn-primary"
                    disabled={!confirmed || isSubmitting}
                    style={{ opacity: (!confirmed || isSubmitting) ? 0.7 : 1 }}
                >
                    {isSubmitting ? 'Envoi en cours...' : 'Générer mon CV'}
                </button>
            </div>
        </div>
    );
};

export default Step7Review;
