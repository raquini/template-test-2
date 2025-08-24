import { useState, useEffect, useCallback } from 'react';
import { BoardFormData } from './types';
import { useSubmitHandlers } from './useSubmitHandlers';

export const useNewBoardModal = (formData: BoardFormData, onClose: () => void) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [validationStatus] = useState<'idle' | 'validating' | 'valid' | 'invalid'>('idle');
  const [validationMessage] = useState('');

  const handleSubmit = useSubmitHandlers(formData, onClose, setError, setIsSubmitting);

  const handleOutsideClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return {
    isSubmitting,
    error,
    validationStatus,
    validationMessage,
    handleSubmit,
    handleOutsideClick
  };
};