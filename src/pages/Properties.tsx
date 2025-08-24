import React, { useState, useMemo } from 'react';
import PropertyCard from '../components/Properties/PropertyCard';
import PropertyFilters from '../components/Properties/PropertyFilters';
import { properties } from '../data/mockData';
import { SearchFilters, Property } from '../types';

const PropertiesPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({});

  const filteredProperties = useMemo(() => {
    return properties.filter((property: Property) => {
      // Type filter
      if (filters.type && property.type !== filters.type) return false;
      
      // Status filter
      if (filters.status && property.status !== filters.status) return false;
      
      // Price filters
      if (filters.minPrice && property.price < filters.minPrice) return false;
      if (filters.maxPrice && property.price > filters.maxPrice) return false;
      
      // Bedroom filters
      if (filters.minBedrooms && property.bedrooms < filters.minBedrooms) return false;
      if (filters.maxBedrooms && property.bedrooms > filters.maxBedrooms) return false;
      
      // Bathroom filters
      if (filters.minBathrooms && property.bathrooms < filters.minBathrooms) return false;
      
      // Location filters
      if (filters.city && !property.address.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
      if (filters.state && !property.address.state.toLowerCase().includes(filters.state.toLowerCase())) return false;
      
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Properties</h1>
          <p className="text-gray-600">
            Showing {filteredProperties.length} of {properties.length} properties
          </p>
        </div>

        {/* Filters */}
        <PropertyFilters filters={filters} onFiltersChange={setFilters} />

        {/* Results */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <svg className="w-24 h-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search filters to see more results
            </p>
            <button
              onClick={() => setFilters({})}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPage;