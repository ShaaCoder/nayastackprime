import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Mail, Phone, Award } from 'lucide-react';
import { Agent } from '../../types';

interface AgentCardProps {
  agent: Agent;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={agent.avatar}
            alt={agent.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{agent.name}</h3>
            <div className="flex items-center mt-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="ml-1 text-sm text-gray-600">
                {agent.rating} ({agent.reviews} reviews)
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{agent.bio}</p>

        <div className="flex items-center text-sm text-gray-600 mb-4">
          <Award className="h-4 w-4 mr-1" />
          <span>{agent.experience} years experience</span>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Specialties</h4>
          <div className="flex flex-wrap gap-1">
            {agent.specialties.slice(0, 3).map((specialty, index) => (
              <span
                key={index}
                className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
              >
                {specialty}
              </span>
            ))}
            {agent.specialties.length > 3 && (
              <span className="text-xs text-gray-500">
                +{agent.specialties.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex space-x-2">
          <a
            href={`mailto:${agent.email}`}
            className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-center text-sm font-medium flex items-center justify-center"
          >
            <Mail className="h-4 w-4 mr-1" />
            Email
          </a>
          <a
            href={`tel:${agent.phone}`}
            className="flex-1 bg-teal-600 text-white py-2 px-3 rounded-lg hover:bg-teal-700 transition-colors duration-200 text-center text-sm font-medium flex items-center justify-center"
          >
            <Phone className="h-4 w-4 mr-1" />
            Call
          </a>
        </div>

        <Link
          to={`/agents/${agent.id}`}
          className="w-full mt-2 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-center font-medium inline-block text-sm"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default AgentCard;