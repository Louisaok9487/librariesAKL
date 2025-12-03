import React, { useState, useMemo } from 'react';
import { MOCK_LIBRARIES } from './constants';
import { FundingTier, SortOption } from './types';
import { LibraryCard } from './components/LibraryCard';
import { Search, Filter, BookOpen, TrendingUp, Info, AlertCircle, HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('fundingDesc');

  const filteredAndSortedLibraries = useMemo(() => {
    let result = [...MOCK_LIBRARIES];

    // Filter
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(
        (lib) =>
          lib.name.toLowerCase().includes(lowerTerm) ||
          lib.address.toLowerCase().includes(lowerTerm)
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortOption === 'nameAsc') {
        return a.name.localeCompare(b.name);
      }
      
      const fundingWeight = {
        [FundingTier.HIGH]: 3,
        [FundingTier.MEDIUM]: 2,
        [FundingTier.LOW]: 1,
      };

      if (sortOption === 'fundingDesc') {
        // Primary sort: Funding
        const diff = fundingWeight[b.fundingTier] - fundingWeight[a.fundingTier];
        // Secondary sort: Name
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      }
      
      if (sortOption === 'fundingAsc') {
        const diff = fundingWeight[a.fundingTier] - fundingWeight[b.fundingTier];
        return diff !== 0 ? diff : a.name.localeCompare(b.name);
      }
      
      return 0;
    });

    return result;
  }, [searchTerm, sortOption]);

  const stats = useMemo(() => {
    return {
      total: MOCK_LIBRARIES.length,
      highBudget: MOCK_LIBRARIES.filter(l => l.fundingTier === FundingTier.HIGH).length,
      mediumBudget: MOCK_LIBRARIES.filter(l => l.fundingTier === FundingTier.MEDIUM).length,
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 pb-20">
      
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">Auckland LibScout</h1>
                <p className="text-xs text-gray-500">Event Budget & Venue Finder</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <div className="flex flex-col items-end">
                <span className="font-semibold text-gray-900">{stats.highBudget}</span>
                <span className="text-xs">High Scale</span>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="flex flex-col items-end">
                <span className="font-semibold text-gray-900">{stats.total}</span>
                <span className="text-xs">Total Venues</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Info Banner */}
        <div className="bg-white border border-indigo-100 shadow-sm rounded-xl p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            How Funding Potential is Estimated
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <div className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-green-200 rounded text-xs">$$$</span>
                Regional Hubs (High)
              </div>
              <p>Large facilities (e.g., Central, Manukau) designated as key regional anchors. These have the largest operational budgets, dedicated event staff, and significant programming funds.</p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-blue-200 rounded text-xs">$$</span>
                Community Libraries (Medium)
              </div>
              <p>Standard suburban branches. Funding allows for local community events, guest speakers, and school holiday programmes, but budgets are tighter than hubs.</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-gray-200 rounded text-xs">$</span>
                Local Branches (Low)
              </div>
              <p>Small rural libraries or boutique village sites. Discretionary spending is limited; events often rely on volunteers or external funding.</p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded border border-gray-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p><strong>Disclaimer:</strong> This classification is an estimation based on public facility size and network hierarchy. It is not based on private internal financial ledgers.</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm"
              placeholder="Search libraries by name or suburb..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="block w-full md:w-48 pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg shadow-sm"
            >
              <option value="fundingDesc">Sort: High Scale First</option>
              <option value="fundingAsc">Sort: Small Scale First</option>
              <option value="nameAsc">Sort: Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filteredAndSortedLibraries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedLibraries.map((lib) => (
              <LibraryCard 
                key={lib.id} 
                library={lib} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <TrendingUp className="mx-auto h-12 w-12 text-gray-300" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No libraries found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search terms.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;