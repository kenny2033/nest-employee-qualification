import React, { useState, useEffect } from 'react';
import {
  employeesAPI,
  qualificationsAPI,
  rolesAPI,
  usersAPI,
} from '../services/api';
import {
  Users,
  BookOpen,
  Award,
  TrendingUp,
  UserPlus,
  AlertCircle,
} from 'lucide-react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({
    employees: 0,
    qualifications: 0,
    roles: 0,
    users: 0,
    loading: true,
    error: null,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setStats((prev) => ({ ...prev, loading: true, error: null }));

      const [employeesRes, qualificationsRes, rolesRes, usersRes] =
        await Promise.all([
          employeesAPI.getAll().catch((err) => ({ data: [] })),
          qualificationsAPI.getAll().catch((err) => ({ data: [] })),
          rolesAPI.getAll().catch((err) => ({ data: [] })),
          usersAPI.getAll().catch((err) => ({ data: [] })),
        ]);

      setStats({
        employees: employeesRes.data?.length || 0,
        qualifications: qualificationsRes.data?.length || 0,
        roles: rolesRes.data?.length || 0,
        users: usersRes.data?.length || 0,
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
      setStats((prev) => ({
        ...prev,
        loading: false,
        error: 'Failed to load dashboard data',
      }));
    }
  };

  if (stats.loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  if (stats.error) {
    return (
      <div className="space-y-6 fade-in">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center">
            <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-red-800">
                Dashboard Error
              </h3>
              <p className="text-red-700">{stats.error}</p>
              <button
                onClick={loadStats}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to CrewGate</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Employees</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.employees}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Qualifications
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.qualifications}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Roles</p>
              <p className="text-2xl font-bold text-gray-900">{stats.roles}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <UserPlus className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats.users}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/employees"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left block"
          >
            <Users className="w-5 h-5 text-blue-600 mb-2" />
            <p className="font-medium text-gray-900">Add Employee</p>
            <p className="text-sm text-gray-600">Create new employee profile</p>
          </Link>

          <Link
            to="/qualifications"
            className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-left block"
          >
            <BookOpen className="w-5 h-5 text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Add Qualification</p>
            <p className="text-sm text-gray-600">Record new qualification</p>
          </Link>

          <Link
            to="/roles"
            className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-left block"
          >
            <Award className="w-5 h-5 text-purple-600 mb-2" />
            <p className="font-medium text-gray-900">Manage Roles</p>
            <p className="text-sm text-gray-600">Create and assign roles</p>
          </Link>

          <Link
            to="/users"
            className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors text-left block"
          >
            <UserPlus className="w-5 h-5 text-orange-600 mb-2" />
            <p className="font-medium text-gray-900">Create User</p>
            <p className="text-sm text-gray-600">Add new user account</p>
          </Link>
        </div>
      </div>

      {/* Getting Started Guide */}
      {stats.employees === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-900 mb-3">
            Getting Started
          </h3>
          <div className="space-y-2 text-blue-800">
            <p>1. First, create a User account in the Users page</p>
            <p>2. Then create Roles in the Roles page</p>
            <p>
              3. Finally, create Employees and assign them to users and roles
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
