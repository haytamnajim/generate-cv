import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

const AIAssistantButton = ({ textToImprove, onImprove, fieldLabel }) => {
    const [isLoading, setIsLoading] = useState(false);

    // ⚠️ REMPLACEZ CETTE URL PAR VOTRE VRAI WEBHOOK N8N
    const WEBHOOK_URL = "https://primary-needlessly-dinosaur.ngrok-free.app/webhook-test/improve-text";

    const handleImprove = async () => {
        if (!textToImprove || textToImprove.length < 10) {
            alert("Le texte est trop court pour être amélioré par l'IA.");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: textToImprove })
            });

            if (!response.ok) throw new Error("Erreur de connexion à l'IA");

            const data = await response.json();

            // On attend une réponse { "improvedText": "..." } venant de n8n
            if (data.improvedText) {
                onImprove(data.improvedText);
            } else {
                throw new Error("L'IA n'a pas renvoyé de texte corrigé.");
            }

        } catch (error) {
            console.error("Erreur IA:", error);
            alert("Impossible d'améliorer le texte pour le moment. Vérifiez que votre workflow n8n est actif.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleImprove}
            disabled={isLoading || !textToImprove}
            className="ai-assistant-btn"
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                padding: '6px 12px',
                marginTop: '8px',
                color: 'var(--primary-color, #6366f1)',
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '6px',
                cursor: isLoading ? 'wait' : 'pointer',
                transition: 'all 0.2s ease',
                fontWeight: 500
            }}
        >
            {isLoading ? (
                <Loader2 size={14} className="animate-spin" />
            ) : (
                <Sparkles size={14} />
            )}
            {isLoading ? 'Amélioration en cours...' : `Améliorer ${fieldLabel || "le texte"} avec l'IA`}
        </button>
    );
};

export default AIAssistantButton;
