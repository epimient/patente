import React, { useState } from 'react';
import axios from 'axios';

const SearchForm = ({ onAnalysisComplete, onError, isLoading, setIsLoading, darkMode }) => {
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!description.trim()) {
      onError('Please enter a description of your invention');
      return;
    }

    if (description.length < 10) {
      onError('Description must be at least 10 characters long');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:8000/api/v1/patents/analyze', {
        description: description,
        num_results: 5
      });

      onAnalysisComplete(response.data);
    } catch (err) {
      console.error('Analysis error:', err);
      
      if (err.response) {
        // Server responded with error status
        onError(`Server error: ${err.response.data.detail || 'Unknown error'}`);
      } else if (err.request) {
        // Request was made but no response received
        onError('Network error: Could not connect to the server. Please make sure the backend is running.');
      } else {
        // Something else happened
        onError(`Request error: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`rounded-xl p-6 shadow-lg ${
      darkMode 
        ? 'bg-pastel-dark-surface border border-pastel-dark-border' 
        : 'bg-pastel-light-surface border border-pastel-light-border'
    }`}>
      <h2 className="text-xl font-semibold mb-4">Analyze Your Invention</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Describe your invention or idea
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:outline-none transition-all duration-300 resize-none ${
              darkMode
                ? 'bg-pastel-dark-background border-pastel-dark-border text-pastel-dark-text focus:ring-pastel-dark-primary focus:border-pastel-dark-primary'
                : 'bg-white border-pastel-light-border text-pastel-light-text focus:ring-pastel-light-primary focus:border-pastel-light-primary'
            }`}
            placeholder="Example: A portable device that uses biometric sensors to monitor heart health in real-time using artificial intelligence..."
            disabled={isLoading}
          />
          <p className={`mt-2 text-xs ${
            darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
          }`}>
            Minimum 10 characters. Maximum 5000 characters.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-sm">
            <span className={`px-2 py-1 rounded-full text-xs ${
              darkMode 
                ? 'bg-pastel-dark-accent text-pastel-dark-background' 
                : 'bg-pastel-light-accent text-gray-800'
            }`}>
              AI-Powered Analysis
            </span>
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center ${
              isLoading
                ? 'opacity-70 cursor-not-allowed'
                : 'hover:scale-[1.02] active:scale-[0.98]'
            } ${
              darkMode
                ? 'bg-pastel-dark-primary text-white hover:bg-opacity-90'
                : 'bg-pastel-light-primary text-gray-800 hover:bg-opacity-90'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              'Analyze Risk'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;