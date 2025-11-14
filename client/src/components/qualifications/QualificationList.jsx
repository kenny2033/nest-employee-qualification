import React, { useState, useEffect } from 'react';
import { qualificationsAPI, employeesAPI } from '../../services/api';
import QualificationCard from './QualificationCard';
import QualificationForm from './QualificationForm';
import LoadingSpinner from '../common/LoadingSpinner';
import { Plus, Search, Filter, BookOpen, AlertCircle } from 'lucide-react';

const QualificationList = () => {
  const [qualifications, setQualifications] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingQualification, setEditingQualification] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    employeeId: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [qualificationsRes, employeesRes] = await Promise.all([
        qualificationsAPI.getAll(),
        employeesAPI.getAll(),
      ]);

      console.log('Qualifications loaded:', qualificationsRes.data);
      console.log('Employees loaded:', employeesRes.data);

      setQualifications(qualificationsRes.data);
      setEmployees(employeesRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Failed to load qualifications');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (qualificationData) => {
    try {
      console.log('Creating qualification with data:', qualificationData);

      // Validate data exists
      if (!qualificationData) {
        console.error('No qualification data provided');
        alert('No qualification data provided');
        return;
      }

      await qualificationsAPI.create(qualificationData);
      await loadData();
      setShowForm(false);
    } catch (error) {
      console.error('Error creating qualification:', error);
      // Error is handled by API interceptor
    }
  };

  const handleUpdate = async (id, qualificationData) => {
    try {
      console.log(
        'Updating qualification:',
        id,
        'with data:',
        qualificationData,
      );

      // Validate data exists
      if (!id || !qualificationData) {
        console.error('Missing ID or qualification data for update');
        alert('Missing data for update');
        return;
      }

      await qualificationsAPI.update(id, qualificationData);
      await loadData();
      setEditingQualification(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating qualification:', error);
      // Error is handled by API interceptor
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this qualification?')) {
      try {
        await qualificationsAPI.delete(id);
        await loadData();
      } catch (error) {
        console.error('Error deleting qualification:', error);
        alert('Failed to delete qualification');
      }
    }
  };

  const filteredQualifications = qualifications.filter((qualification) => {
    const matchesSearch =
      qualification.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      qualification.institution
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesType = !filters.type || qualification.type === filters.type;
    const matchesCategory =
      !filters.category || qualification.category === filters.category;
    const matchesEmployee =
      !filters.employeeId ||
      qualification.employeeId?._id === filters.employeeId ||
      qualification.employeeId === filters.employeeId;

    return matchesSearch && matchesType && matchesCategory && matchesEmployee;
  });

  if (loading) return <LoadingSpinner text="Loading qualifications..." />;

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Qualifications</h1>
          <p className="text-gray-600">
            Manage educational and professional qualifications
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Qualification
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search qualifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <select
              value={filters.type}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, type: e.target.value }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Types</option>
              <option value="degree">Degree</option>
              <option value="certification">Certification</option>
              <option value="workshop">Workshop</option>
              <option value="conference">Conference</option>
              <option value="publication">Publication</option>
              <option value="award">Award</option>
            </select>
          </div>

          <div>
            <select
              value={filters.employeeId}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, employeeId: e.target.value }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Employees</option>
              {employees.map((employee) => (
                <option key={employee._id} value={employee._id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Qualifications Grid */}
      {filteredQualifications.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No qualifications found
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || filters.type || filters.employeeId
              ? 'Try adjusting your search terms or filters'
              : 'Get started by adding your first qualification'}
          </p>
          {!searchTerm && !filters.type && !filters.employeeId && (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Qualification
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQualifications.map((qualification) => (
            <QualificationCard
              key={qualification._id}
              qualification={qualification}
              onEdit={setEditingQualification}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Qualification Form Modal */}
      {(showForm || editingQualification) && (
        <QualificationForm
          qualification={editingQualification}
          onSubmit={editingQualification ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingQualification(null);
          }}
        />
      )}
    </div>
  );
};

export default QualificationList;
