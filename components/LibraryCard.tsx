
import React from 'react';
import { Library, FundingTier } from '../types';
import { MapPin, Clock, Users } from 'lucide-react';

interface LibraryCardProps {
  library: Library;
}

const FundingBadge: React.FC<{ tier: FundingTier }> = ({ tier }) => {
  const colors = {
    [FundingTier.HIGH]: 'bg-green-100 text-green-800 border-green-200',
    [FundingTier.MEDIUM]: 'bg-blue-100 text-blue-800 border-blue-200',
    [FundingTier.LOW]: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  const labels = {
    [FundingTier.HIGH]: '$$$ High Scale',
    [FundingTier.MEDIUM]: '$$ Medium Scale',
    [FundingTier.LOW]: '$ Community Scale',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[tier]}`}>
      {labels[tier]}
    </span>
  );
};

export const LibraryCard: React.FC<LibraryCardProps> = ({ library }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col h-full">
      <div className="h-32 bg-gray-200 relative">
         <img 
            src={library.imageUrl} 
            alt={library.name} 
            className="w-full h-full object-cover"
         />
         <div className="absolute top-2 right-2">
            <FundingBadge tier={library.fundingTier} />
         </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{library.name}</h3>
        
        <div className="space-y-4 mt-4 flex-1">
          {/* Address */}
          <div className="flex items-start gap-3 text-sm text-gray-600">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gray-400" />
            <span>{library.address}</span>
          </div>
          
          {/* Hours */}
          <div className="flex items-start gap-3 text-sm text-gray-600">
            <Clock className="w-4 h-4 mt-0.5 shrink-0 text-gray-400" />
            <span>{library.hours}</span>
          </div>

          {/* Description */}
          <div className="flex items-start gap-3 text-sm text-gray-600">
             <Users className="w-4 h-4 mt-0.5 shrink-0 text-gray-400" />
             <span className="italic">{library.capacityDescription}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
