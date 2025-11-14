import React from 'react';
import { Calendar, Building, Award, Edit2, Trash2 } from 'lucide-react';

const QualificationCard = ({ qualification, onEdit, onDelete }) => {
  const getTypeColor = (type) => {
    const colors = {
      degree: 'bg-blue-100 text-blue-800',
      certification: 'bg-green-100 text-green-800',
      workshop: 'bg-yellow-100 text-yellow-800',
      conference: 'bg-purple-100 text-purple-800',
      publication: 'bg-red-100 text-red-800',
      award: 'bg-orange-100 text-orange-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryColor = (category) => {
    const colors = {
      education: 'bg-indigo-100 text-indigo-800',
      cloud: 'bg-cyan-100 text-cyan-800',
      frontend: 'bg-pink-100 text-pink-800',
      backend: 'bg-amber-100 text-amber-800',
      devops: 'bg-lime-100 text-lime-800',
      leadership: 'bg-violet-100 text-violet-800',
      product: 'bg-rose-100 text-rose-800',
      design: 'bg-emerald-100 text-emerald-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {qualification.title}
          </h3>
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Building className="w-4 h-4 mr-2" />
            <span>{qualification.institution}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 mb-3">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Year: {qualification.year}</span>
            {qualification.experienceYears && (
              <span className="ml-4">
                Experience: {qualification.experienceYears} years
              </span>
            )}
          </div>
        </div>
        <div className="flex space-x-2 ml-4">
          <button
            onClick={() => onEdit(qualification)}
            className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(qualification._id)}
            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(
            qualification.type,
          )}`}
        >
          <Award className="w-3 h-3 mr-1" />
          {qualification.type}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(
            qualification.category,
          )}`}
        >
          {qualification.category}
        </span>
      </div>

      {qualification.description && (
        <p className="text-sm text-gray-600 mb-3">
          {qualification.description}
        </p>
      )}

      {qualification.skillsGained && qualification.skillsGained.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">
            Skills Gained:
          </p>
          <div className="flex flex-wrap gap-1">
            {qualification.skillsGained.slice(0, 4).map((skill, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
              >
                {skill}
              </span>
            ))}
            {qualification.skillsGained.length > 4 && (
              <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-500 rounded">
                +{qualification.skillsGained.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      {qualification.employeeId && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Employee: {qualification.employeeId.name || 'Unknown'}
          </p>
        </div>
      )}
    </div>
  );
};

export default QualificationCard;
