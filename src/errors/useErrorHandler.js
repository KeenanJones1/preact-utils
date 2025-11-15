import { useState, useCallback } from 'preact/hooks';
import { handleError, parseError } from './errorHandler';

export const useErrorHandler = (options = {}) => {
  const [error, setError] = useState(null);
  const [isError, setIsError] = useState(false);

  const clearError = useCallback(() => {
    setError(null);
    setIsError(false);
  }, []);

  const handleErrorCallback = useCallback((err, context = {}) => {
    const parsedError = handleError(err, { ...options, context });
    setError(parsedError);
    setIsError(true);
    return parsedError;
  }, [options]);

  const withErrorHandler = useCallback((fn) => {
    return async (...args) => {
      try {
        clearError();
        return await fn(...args);
      } catch (err) {
        handleErrorCallback(err);
        throw err;
      }
    };
  }, [clearError, handleErrorCallback]);

  return {
    error,
    isError,
    handleError: handleErrorCallback,
    clearError,
    withErrorHandler
  };
};
