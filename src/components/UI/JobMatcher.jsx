import React, { useState } from 'react';
import { useFormContext } from '../../context/FormContext';
import { Target, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const JobMatcher = () => {
    const { data } = useFormContext();
    const [jobDescription, setJobDescription] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const WEBHOOK_URL = "https://primary-needlessly-dinosaur.ngrok-free.app/webhook-test/analyze-match";
    const ADAPTER_WEBHOOK_URL = "https://primary-needlessly-dinosaur.ngrok-free.app/webhook-test/adapter-cv";
    const [isOptimizing, setIsOptimizing] = useState(false);

    const handleGenerateOptimizedCV = async () => {
        setIsOptimizing(true);
        try {
            const response = await fetch(ADAPTER_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    cvData: data,
                    jobDescription: jobDescription
                })
            });

            if (!response.ok) throw new Error("Erreur lors de la génération du CV optimisé");

            // Handle Blob response (PDF)
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            // Trigger download
            const a = document.createElement('a');
            a.href = url;
            a.download = `CV_Optimise_${data.nom || 'Candidat'}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);

            alert("Votre CV optimisé a été téléchargé ! 🚀");

        } catch (err) {
            console.error("Erreur optimisation:", err);
            alert("Impossible de générer le CV optimisé. Vérifiez le workflow n8n.");
        } finally {
            setIsOptimizing(false);
        }
    };

    const handleAnalyze = async () => {
        if (!jobDescription || jobDescription.length < 50) {
            alert("Veuillez entrer une description de poste complète (min. 50 caractères)");
            return;
        }

        setIsAnalyzing(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    cvData: data,
                    jobDescription: jobDescription
                })
            });

            if (!response.ok) throw new Error("Erreur de connexion à l'analyseur IA");

            const analysisResult = await response.json();

            if (analysisResult.score !== undefined && analysisResult.advice) {
                setResult(analysisResult);
            } else {
                throw new Error("Format de réponse invalide");
            }

        } catch (err) {
            console.error("Erreur analyse:", err);
            setError("Impossible d'analyser pour le moment. Vérifiez que le workflow n8n est actif.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 75) return '#34d399';
        if (score >= 50) return '#fbbf24';
        return '#f87171';
    };

    const getScoreLabel = (score) => {
        if (score >= 75) return 'Excellent Match';
        if (score >= 50) return 'Bon Match';
        return 'Match Faible';
    };

    return (
        <div style={{
            background: 'rgba(139, 92, 246, 0.05)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            marginBottom: '2rem'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Target size={24} color="var(--primary-color)" />
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Analyse de Compatibilité</h3>
            </div>

            <div className="form-group">
                <label className="label">Collez l'offre d'emploi ici</label>
                <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="textarea"
                    rows={6}
                    placeholder="Collez ici la description complète du poste que vous visez..."
                    disabled={isAnalyzing}
                />
            </div>

            <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing || jobDescription.length < 50}
                className="btn btn-primary"
                style={{
                    width: '100%',
                    marginBottom: result || error ? '1.5rem' : 0
                }}
            >
                {isAnalyzing ? (
                    <>
                        <Loader2 size={16} className="animate-spin" style={{ marginRight: '0.5rem' }} />
                        Analyse en cours...
                    </>
                ) : (
                    <>
                        <Target size={16} style={{ marginRight: '0.5rem' }} />
                        Analyser la compatibilité
                    </>
                )}
            </button>

            {error && (
                <div style={{
                    background: 'rgba(248, 113, 113, 0.1)',
                    border: '1px solid rgba(248, 113, 113, 0.3)',
                    borderRadius: '8px',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                }}>
                    <AlertCircle size={20} color="#f87171" />
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{error}</p>
                </div>
            )}

            {result && (
                <div style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '1.5rem'
                }}>
                    {/* Score Display */}
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{
                            width: '120px',
                            height: '120px',
                            margin: '0 auto',
                            borderRadius: '50%',
                            background: `conic-gradient(${getScoreColor(result.score)} ${result.score * 3.6}deg, rgba(255,255,255,0.1) 0deg)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            boxShadow: `0 0 30px ${getScoreColor(result.score)}40`
                        }}>
                            <div style={{
                                width: '90px',
                                height: '90px',
                                borderRadius: '50%',
                                background: 'var(--card-bg)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <div style={{
                                    fontSize: '2rem',
                                    fontWeight: 'bold',
                                    color: getScoreColor(result.score)
                                }}>
                                    {result.score}%
                                </div>
                            </div>
                        </div>
                        <p style={{
                            marginTop: '0.75rem',
                            fontSize: '1rem',
                            fontWeight: '600',
                            color: getScoreColor(result.score)
                        }}>
                            {getScoreLabel(result.score)}
                        </p>
                    </div>

                    {/* Advice List */}
                    <div>
                        <h4 style={{
                            fontSize: '1rem',
                            marginBottom: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <CheckCircle size={18} color="var(--success-color)" />
                            Conseils pour améliorer votre compatibilité :
                        </h4>
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0
                        }}>
                            {result.advice.map((tip, index) => (
                                <li key={index} style={{
                                    background: 'rgba(52, 211, 153, 0.1)',
                                    border: '1px solid rgba(52, 211, 153, 0.2)',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    marginBottom: '0.5rem',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.5'
                                }}>
                                    <span style={{ color: 'var(--success-color)', marginRight: '0.5rem' }}>✓</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* OPTIMIZED CV BUTTON */}
                    <button
                        type="button"
                        onClick={handleGenerateOptimizedCV}
                        disabled={isOptimizing}
                        className="btn btn-primary"
                        style={{
                            width: '100%',
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                            border: 'none',
                            padding: '1rem',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)',
                            animation: 'pulse 2s infinite',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            cursor: isOptimizing ? 'wait' : 'pointer'
                        }}
                    >
                        {isOptimizing ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Génération de la version optimisée...
                            </>
                        ) : (
                            <>
                                🚀 Télécharger mon CV Optimisé pour ce poste
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

export default JobMatcher;
