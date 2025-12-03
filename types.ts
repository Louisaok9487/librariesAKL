
export enum FundingTier {
  HIGH = 'High', // Large hubs, community centers
  MEDIUM = 'Medium', // Standard suburban branches
  LOW = 'Low' // Small rural or kiosk libraries
}

export interface Library {
  id: string;
  name: string;
  address: string;
  hours: string;
  fundingTier: FundingTier;
  capacityDescription: string;
  imageUrl?: string;
}

export interface PitchRequest {
  libraryName: string;
  eventType: string;
  targetAudience: string;
  keyBenefits: string;
}

export type SortOption = 'fundingDesc' | 'fundingAsc' | 'nameAsc';
