import React, { useState, useRef, useCallback } from 'react';
import { useFormContext } from '../../context/FormContext';
import { Upload, X, Camera } from 'lucide-react';

const Step0Photo = () => {
    const { data, updateData, nextStep } = useFormContext();
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef(null);

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

    const validateFile = (file) => {
        if (!file) {
            return 'Veuillez sélectionner un fichier';
        }
        if (!ALLOWED_TYPES.includes(file.type)) {
            return 'Format non supporté. Utilisez JPG, PNG, GIF ou WebP.';
        }
        if (file.size > MAX_FILE_SIZE) {
            return 'Le fichier est trop volumineux (max 5 Mo)';
        }
        return null;
    };

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    };

    const handleFile = useCallback(async (file) => {
        setError('');
        const validationError = validateFile(file);
        
        if (validationError) {
            setError(validationError);
            return;
        }

        setIsLoading(true);
        try {
            const base64 = await convertToBase64(file);
            updateData({ photoBase64: base64 });
        } catch (err) {
            setError('Erreur lors de la lecture du fichier');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [updateData]);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        
        const file = e.dataTransfer.files[0];
        if (file) {
            handleFile(file);
        }
    }, [handleFile]);

    const handleInputChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemovePhoto = () => {
        updateData({ photoBase64: '' });
        setError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.photoBase64) {
            nextStep();
        }
    };

    const hasPhoto = !!data.photoBase64;

    return (
        <form onSubmit={handleSubmit}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                Photo de Profil
            </h2>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Ajoutez une photo professionnelle pour personnaliser votre CV. Cette étape est obligatoire.
            </p>

            <div className="photo-upload-container">
                {hasPhoto ? (
                    <div className="photo-preview-wrapper">
                        <div className="photo-preview">
                            <img src={data.photoBase64} alt="Photo de profil" />
                        </div>
                        <button 
                            type="button" 
                            className="photo-remove-btn"
                            onClick={handleRemovePhoto}
                            aria-label="Supprimer la photo"
                        >
                            <X size={18} />
                        </button>
                        <p style={{ marginTop: '1rem', color: 'var(--success-color)', fontWeight: 500 }}>
                            ✓ Photo ajoutée avec succès
                        </p>
                    </div>
                ) : (
                    <div
                        className={`photo-upload-zone ${isDragging ? 'drag-over' : ''} ${error ? 'has-error' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={handleClick}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/gif,image/webp"
                            onChange={handleInputChange}
                            style={{ display: 'none' }}
                        />
                        
                        {isLoading ? (
                            <div className="photo-upload-loading">
                                <div className="spinner"></div>
                                <p>Chargement...</p>
                            </div>
                        ) : (
                            <>
                                <div className="photo-upload-icon">
                                    <Camera size={48} strokeWidth={1.5} />
                                </div>
                                <p className="photo-upload-text">
                                    <strong>Glissez-déposez</strong> votre photo ici
                                </p>
                                <p className="photo-upload-subtext">
                                    ou cliquez pour parcourir
                                </p>
                                <p className="photo-upload-hint">
                                    JPG, PNG, GIF ou WebP • Max 5 Mo
                                </p>
                            </>
                        )}
                    </div>
                )}

                {error && (
                    <p className="error-text" style={{ marginTop: '1rem', textAlign: 'center' }}>
                        {error}
                    </p>
                )}
            </div>

            <div className="button-group" style={{ justifyContent: 'flex-end' }}>
                <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={!hasPhoto}
                    style={{ opacity: hasPhoto ? 1 : 0.6 }}
                >
                    Suivant
                </button>
            </div>
        </form>
    );
};

export default Step0Photo;
