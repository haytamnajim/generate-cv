
import React from 'react';
import { useFormContext } from '../../context/FormContext';
import { Download, RotateCcw } from 'lucide-react';

const Step8Preview = () => {
    const { pdfUrl, data } = useFormContext();

    const handleReset = () => {
        // Simple reload to clear everything or we can implement a reset function in context
        if (confirm("Voulez-vous vraiment recommencer ? Cela effacera toutes vos données.")) {
            window.location.reload();
        }
    };

    if (!pdfUrl) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
                <p>Erreur : Aucun PDF à afficher.</p>
                <button onClick={handleReset} className="btn btn-secondary">Recommencer</button>
            </div>
        );
    }

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-in-out' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'center' }}>
                Votre CV est prêt !
            </h2>

            <div style={{
                width: '100%',
                height: '600px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                background: '#f9fafb',
                marginBottom: '1.5rem'
            }}>
                <iframe
                    src={pdfUrl}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    title="Aperçu du CV"
                />
            </div>

            <div className="button-group" style={{ justifyContent: 'center', gap: '1rem' }}>
                <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn-secondary"
                >
                    <RotateCcw size={18} style={{ marginRight: '0.5rem' }} /> Recommencer
                </button>

                <a
                    href={pdfUrl}
                    download={`cv_${data.prenom}_${data.nom}.pdf`}
                    className="btn btn-primary"
                    style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}
                >
                    <Download size={18} style={{ marginRight: '0.5rem' }} /> Télécharger le PDF
                </a>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default Step8Preview;
