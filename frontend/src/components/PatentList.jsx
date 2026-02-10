import React from 'react';
import PatentCard from './PatentCard';

const PatentList = ({ patents, totalFound, darkMode }) => {
  if (!patents || patents.length === 0) {
    return (
      <div className={`rounded-xl p-6 shadow-lg ${
        darkMode 
          ? 'bg-pastel-dark-surface border border-pastel-dark-border' 
          : 'bg-pastel-light-surface border border-pastel-light-border'
      }`}>
        <h3 className="text-xl font-semibold mb-4">Similar Patents</h3>
        <p className={`${darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'}`}>
          No similar patents were found. This suggests your invention may be novel.
        </p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl p-6 shadow-lg ${
      darkMode 
        ? 'bg-pastel-dark-surface border border-pastel-dark-border' 
        : 'bg-pastel-light-surface border border-pastel-light-border'
    }`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h3 className="text-xl font-semibold">Similar Patents Found</h3>
        <p className={`mt-2 sm:mt-0 text-sm ${
          darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
        }`}>
          Showing {patents.length} of {totalFound} similar patents
        </p>
      </div>
      
      <div className="space-y-4">
        {patents.map((patent, index) => (
          <PatentCard key={patent.lens_id || index} patent={patent} darkMode={darkMode} />
        ))}
      </div>
    </div>
  );
};

export default PatentList;