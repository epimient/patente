import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Calendar, Building, Globe } from 'lucide-react';

const PatentCard = ({ patent, darkMode }) => {
  const [expanded, setExpanded] = useState(false);

  const {
    title,
    abstract,
    applicant,
    publication_date,
    jurisdiction,
    publication_type,
    doc_number,
    ai_summary
  } = patent;

  const hasDetails = abstract || applicant || publication_date || jurisdiction || doc_number;

  return (
    <div className={`rounded-lg p-5 transition-all duration-300 ${
      darkMode 
        ? 'bg-pastel-dark-background border border-pastel-dark-border hover:border-pastel-dark-primary' 
        : 'bg-white border border-pastel-light-border hover:border-pastel-light-primary'
    }`}>
      <div 
        className="cursor-pointer"
        onClick={() => hasDetails && setExpanded(!expanded)}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-start gap-2">
              <h4 className="font-semibold text-lg">{title}</h4>
              {hasDetails && (
                <button className="mt-1 flex-shrink-0">
                  {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              )}
            </div>
            
            {ai_summary && (
              <div className={`mt-3 p-3 rounded-lg ${
                darkMode 
                  ? 'bg-pastel-dark-surface' 
                  : 'bg-pastel-light-accent/30'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <FileText size={16} className={
                    darkMode ? 'text-pastel-dark-accent' : 'text-pastel-light-accent'
                  } />
                  <span className="text-sm font-medium">AI Summary</span>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                }`}>{ai_summary}</p>
              </div>
            )}
          </div>
          
          {doc_number && (
            <span className={`px-2 py-1 rounded text-xs ${
              darkMode 
                ? 'bg-pastel-dark-surface text-pastel-dark-text' 
                : 'bg-pastel-light-surface text-pastel-light-text'
            }`}>
              {doc_number}
            </span>
          )}
        </div>
      </div>
      
      {hasDetails && expanded && (
        <div className={`mt-4 pt-4 border-t ${
          darkMode ? 'border-pastel-dark-border' : 'border-pastel-light-border'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {abstract && (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <FileText size={16} className={
                    darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                  } />
                  <span className="text-sm font-medium">Abstract</span>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                }`}>{abstract}</p>
              </div>
            )}
            
            {applicant && (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Building size={16} className={
                    darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                  } />
                  <span className="text-sm font-medium">Applicant</span>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                }`}>{applicant}</p>
              </div>
            )}
            
            {publication_date && (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Calendar size={16} className={
                    darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                  } />
                  <span className="text-sm font-medium">Publication Date</span>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                }`}>{publication_date}</p>
              </div>
            )}
            
            {(jurisdiction || publication_type) && (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Globe size={16} className={
                    darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                  } />
                  <span className="text-sm font-medium">Details</span>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'
                }`}>
                  {jurisdiction && `Jurisdiction: ${jurisdiction}`}
                  {jurisdiction && publication_type && ', '}
                  {publication_type && `Type: ${publication_type}`}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatentCard;