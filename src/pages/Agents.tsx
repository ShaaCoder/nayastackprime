import React from 'react';
import AgentCard from '../components/Agents/AgentCard';
import { agents } from '../data/mockData';

const AgentsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Agents</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of experienced real estate professionals is dedicated to helping you find the perfect property 
            or sell your current home with exceptional service and market expertise.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-blue-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Work Together?</h2>
            <p className="text-gray-600 mb-6">
              Contact any of our agents directly or reach out to our team for personalized assistance
            </p>
            <a
              href="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium inline-block"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentsPage;