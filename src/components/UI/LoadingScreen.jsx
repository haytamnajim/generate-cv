
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const LoadingScreen = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    const messages = [
        "Envoi des données en cours...",
        "Gemini analyse votre profil...",
        "Rédaction du contenu optimisé...",
        "Mise en page du CV...",
        "Génération du PDF...",
        "Finalisation..."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 2000); // Change message every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)',
            color: 'white',
            textAlign: 'center'
        }}>
            <Loader2
                size={64}
                color="var(--primary-color, #3b82f6)"
                style={{
                    animation: 'spin 1s linear infinite',
                    marginBottom: '1.5rem'
                }}
            />

            <h2 style={{
                fontSize: '1.5rem',
                marginBottom: '1rem',
                fontWeight: 600
            }}>
                Création de votre CV
            </h2>

            <p style={{
                fontSize: '1.1rem',
                opacity: 0.9,
                minHeight: '2rem',
                maxWidth: '80%'
            }}>
                {messages[messageIndex]}
            </p>

            <style>
                {`
                    @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
};

export default LoadingScreen;
