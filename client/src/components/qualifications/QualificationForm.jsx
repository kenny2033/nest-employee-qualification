import React, { useState, useEffect } from 'react';
import { employeesAPI } from '../../services/api';
import { X } from 'lucide-react';

const QualificationForm = ({ qualification, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    institution: '',
    year: new Date().getFullYear(),
    employeeId: '',
    type: 'degree',
    category: 'education',
    description: '',
    skillsGained: [],
  });
  const [employees, setEmployees] = useState([]);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    loadEmployees();
    if (qualification) {
      setFormData({
        title: qualification.title || '',
        institution: qualification.institution || '',
        year: qualification.year || new Date().getFullYear(),
        employeeId:
          qualification.employeeId?._id || qualification.employeeId || '',
        type: qualification.type || 'degree',
        category: qualification.category || 'education',
        description: qualification.description || '',
        skillsGained: qualification.skillsGained || [],
      });
    }
  }, [qualification]);

  const loadEmployees = async () => {
    try {
      const response = await employeesAPI.getAll();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Form data before processing:', formData);

    // Prepare data for backend
    const qualificationData = {
      title: formData.title.trim(),
      institution: formData.institution.trim(),
      year: parseInt(formData.year),
      employeeId: formData.employeeId,
      type: formData.type,
      category: formData.category,
      description: formData.description.trim() || undefined,
      skillsGained:
        formData.skillsGained.length > 0 ? formData.skillsGained : undefined,
    };

    console.log('Data being sent to backend:', qualificationData);

    // Validate required fields
    if (!qualificationData.title) {
      alert('Title is required');
      return;
    }
    if (!qualificationData.institution) {
      alert('Institution is required');
      return;
    }
    if (!qualificationData.employeeId) {
      alert('Please select an employee');
      return;
    }

    // Validate year range
    const currentYear = new Date().getFullYear();
    if (qualificationData.year < 1900 || qualificationData.year > currentYear) {
      alert(`Year must be between 1900 and ${currentYear}`);
      return;
    }

    // FIX: Call onSubmit with the correct parameters
    if (qualification) {
      // Editing: pass id and data
      onSubmit(qualification._id, qualificationData);
    } else {
      // Creating: pass only data
      onSubmit(qualificationData);
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skillsGained.includes(newSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        skillsGained: [...prev.skillsGained, newSkill.trim()],
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skillsGained: prev.skillsGained.filter(
        (skill) => skill !== skillToRemove,
      ),
    }));
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {qualification ? 'Edit Qualification' : 'Add Qualification'}
            </h2>
            <p className="text-sm text-gray-600">
              {qualification
                ? 'Update qualification details'
                : 'Add a new qualification record'}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Bachelor of Computer Science"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Institution *
                </label>
                <input
                  type="text"
                  required
                  value={formData.institution}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      institution: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="University of Technology"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year *
                </label>
                <select
                  required
                  value={formData.year}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      year: parseInt(e.target.value),
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee *
                </label>
                <select
                  required
                  value={formData.employeeId}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      employeeId: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select an employee</option>
                  {employees.map((employee) => (
                    <option key={employee._id} value={employee._id}>
                      {employee.name} - {employee.position}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type *
                </label>
                <select
                  required
                  value={formData.type}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, type: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="degree">Degree</option>
                  <option value="certification">Certification</option>
                  <option value="workshop">Workshop</option>
                  <option value="conference">Conference</option>
                  <option value="publication">Publication</option>
                  <option value="award">Award</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="education">Education</option>
                  <option value="cloud">Cloud</option>
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="devops">DevOps</option>
                  <option value="leadership">Leadership</option>
                  <option value="product">Product</option>
                  <option value="design">Design</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Brief description of the qualification..."
                />
              </div>
            </div>
          </div>

          {/* Skills Gained */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skills Gained
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) =>
                  e.key === 'Enter' && (e.preventDefault(), handleAddSkill())
                }
                placeholder="Add a skill (e.g., JavaScript, React)"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.skillsGained.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {qualification ? 'Update Qualification' : 'Create Qualification'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QualificationForm;
