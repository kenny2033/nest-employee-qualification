import React from 'react';
import { Mail, Phone, MapPin, Edit2, Trash2, Award } from 'lucide-react';

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
  const getLevelColor = (level) => {
    const colors = {
      IC1: 'bg-blue-100 text-blue-800',
      IC2: 'bg-green-100 text-green-800',
      IC3: 'bg-yellow-100 text-yellow-800',
      IC4: 'bg-orange-100 text-orange-800',
      IC5: 'bg-red-100 text-red-800',
      M1: 'bg-purple-100 text-purple-800',
      M2: 'bg-indigo-100 text-indigo-800',
      M3: 'bg-pink-100 text-pink-800',
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-white">
                  {employee.name
                    ?.split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {employee.name}
              </h3>
              <p className="text-sm text-gray-600">{employee.position}</p>
              <div className="flex items-center mt-1 space-x-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(
                    employee.level,
                  )}`}
                >
                  <Award className="w-3 h-3 mr-1" />
                  {employee.level}
                </span>
                {employee.profile?.department && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {employee.profile.department}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(employee)}
              className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(employee._id)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-6">
        <div className="grid grid-cols-1 gap-4">
          {/* Contact Info */}
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="w-4 h-4 mr-2" />
              <span>{employee.userId?.email || 'No email'}</span>
            </div>
            {employee.profile?.location && (
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{employee.profile.location}</span>
              </div>
            )}
          </div>

          {/* Roles */}
          {employee.roles && employee.roles.length > 0 && (
            <div className="mt-3">
              <p className="text-sm font-medium text-gray-700 mb-1">Roles:</p>
              <div className="flex flex-wrap gap-1">
                {employee.roles.map((role, index) => {
                  // Handle both populated role objects and role IDs
                  let roleName = 'Unknown Role';
                  if (typeof role === 'object' && role.name) {
                    roleName = role.name;
                  } else if (typeof role === 'string') {
                    // If it's a string ID, find the role in our roles state
                    const foundRole = roles.find((r) => r._id === role);
                    roleName = foundRole ? foundRole.name : 'Unknown Role';
                  }
                  return (
                    <span
                      key={index}
                      className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
                    >
                      {roleName}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Skills */}
          {employee.skills?.technical &&
            employee.skills.technical.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                  Skills
                </h4>
                <div className="flex flex-wrap gap-1">
                  {employee.skills.technical.slice(0, 5).map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
                    >
                      {skill}
                    </span>
                  ))}
                  {employee.skills.technical.length > 5 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-500">
                      +{employee.skills.technical.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
