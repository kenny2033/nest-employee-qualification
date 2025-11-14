import React from 'react';
import { Edit2, Trash2, Users, Tag } from 'lucide-react';

const RoleCard = ({ role, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      engineering: 'bg-blue-100 text-blue-800',
      product: 'bg-green-100 text-green-800',
      design: 'bg-purple-100 text-purple-800',
      leadership: 'bg-orange-100 text-orange-800',
      operations: 'bg-indigo-100 text-indigo-800',
      sales: 'bg-pink-100 text-pink-800',
      support: 'bg-cyan-100 text-cyan-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-900 mr-3">
              {role.name}
            </h3>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(
                role.category,
              )}`}
            >
              <Tag className="w-3 h-3 mr-1" />
              {role.category}
            </span>
          </div>

          {role.description && (
            <p className="text-sm text-gray-600 mb-3">{role.description}</p>
          )}

          <div className="flex items-center text-sm text-gray-500">
            <Users className="w-4 h-4 mr-1" />
            <span>
              {role.employeeCount || 0} employee
              {role.employeeCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        <div className="flex space-x-2 ml-4">
          <button
            onClick={() => onEdit(role)}
            className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(role._id)}
            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {role.permissions && role.permissions.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Permissions:</p>
          <div className="flex flex-wrap gap-1">
            {role.permissions.slice(0, 3).map((permission, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
              >
                {permission}
              </span>
            ))}
            {role.permissions.length > 3 && (
              <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-500 rounded">
                +{role.permissions.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleCard;
