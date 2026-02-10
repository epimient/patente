import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

const RiskIndicator = ({ riskAnalysis, darkMode }) => {
  const { risk_level, explanation } = riskAnalysis;
  
  // Determine risk level properties
  let riskColor, riskIcon, riskLabel, bgColor;
  
  switch (risk_level.toLowerCase()) {
    case 'alto':
    case 'high':
      riskColor = darkMode ? 'text-pastel-dark-high-risk' : 'text-pastel-light-high-risk';
      bgColor = darkMode ? 'bg-pastel-dark-high-risk/20' : 'bg-pastel-light-high-risk/20';
      riskIcon = <AlertTriangle className="w-6 h-6" />;
      riskLabel = 'High Risk';
      break;
    case 'medio':
    case 'medium':
      riskColor = darkMode ? 'text-pastel-dark-medium-risk' : 'text-pastel-light-medium-risk';
      bgColor = darkMode ? 'bg-pastel-dark-medium-risk/20' : 'bg-pastel-light-medium-risk/20';
      riskIcon = <AlertCircle className="w-6 h-6" />;
      riskLabel = 'Medium Risk';
      break;
    case 'bajo':
    case 'low':
      riskColor = darkMode ? 'text-pastel-dark-low-risk' : 'text-pastel-light-low-risk';
      bgColor = darkMode ? 'bg-pastel-dark-low-risk/20' : 'bg-pastel-light-low-risk/20';
      riskIcon = <CheckCircle className="w-6 h-6" />;
      riskLabel = 'Low Risk';
      break;
    default:
      riskColor = darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text';
      bgColor = darkMode ? 'bg-pastel-dark-surface' : 'bg-pastel-light-surface';
      riskIcon = <AlertCircle className="w-6 h-6" />;
      riskLabel = 'Unknown Risk';
  }

  return (
    <div className={`rounded-xl p-6 shadow-lg ${
      darkMode 
        ? 'bg-pastel-dark-surface border border-pastel-dark-border' 
        : 'bg-pastel-light-surface border border-pastel-light-border'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-full ${bgColor}`}>
          <div className={riskColor}>
            {riskIcon}
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">Risk Assessment</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${riskColor} ${bgColor}`}>
              {riskLabel}
            </span>
          </div>
          <p className={`${darkMode ? 'text-pastel-dark-text' : 'text-pastel-light-text'}`}>
            {explanation}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RiskIndicator;