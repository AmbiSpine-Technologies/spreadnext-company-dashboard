"use client"
import React, { useState } from 'react';
import { Briefcase, Users, TrendingUp, Settings, Plus, Eye, Edit, Trash2, Search, Filter } from 'lucide-react';

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [jobs, setJobs] = useState([
    { id: 1, title: 'Software Engineer', applications: 45, status: 'Active', posted: '2 days ago' },
    { id: 2, title: 'Product Manager', applications: 32, status: 'Active', posted: '5 days ago' },
    { id: 3, title: 'UI/UX Designer', applications: 28, status: 'Closed', posted: '1 week ago' }
  ]);

  const stats = {
    activeJobs: 12,
    totalApplications: 234,
    shortlisted: 45,
    hired: 8
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Company Dashboard</h1>
              <p className="text-sm text-gray-500">Tech Solutions Pvt Ltd</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
              <Plus size={20} />
              Post New Job
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {['overview', 'jobs', 'applicants', 'analytics'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 border-b-2 font-medium capitalize ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard
                icon={<Briefcase className="text-blue-600" />}
                label="Active Jobs"
                value={stats.activeJobs}
                trend="+2 this week"
              />
              <StatCard
                icon={<Users className="text-green-600" />}
                label="Total Applications"
                value={stats.totalApplications}
                trend="+18 this week"
              />
              <StatCard
                icon={<TrendingUp className="text-purple-600" />}
                label="Shortlisted"
                value={stats.shortlisted}
                trend="+5 this week"
              />
              <StatCard
                icon={<Users className="text-orange-600" />}
                label="Hired"
                value={stats.hired}
                trend="+1 this month"
              />
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <ActivityItem
                  text="New application for Software Engineer position"
                  time="2 hours ago"
                />
                <ActivityItem
                  text="Interview scheduled with Rahul Sharma"
                  time="4 hours ago"
                />
                <ActivityItem
                  text="Product Manager job posting reached 50 applications"
                  time="1 day ago"
                />
                <ActivityItem
                  text="Candidate hired for UI/UX Designer role"
                  time="2 days ago"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow p-4 flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search jobs..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="px-4 py-2 border rounded-lg flex items-center gap-2 hover:bg-gray-50">
                <Filter size={20} />
                Filter
              </button>
            </div>

            {/* Jobs List */}
            <div className="bg-white rounded-lg shadow">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="p-6 border-b last:border-b-0 hover:bg-gray-50 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                      <div className="flex gap-4 mt-2 text-sm text-gray-500">
                        <span>{job.applications} applications</span>
                        <span>Posted {job.posted}</span>
                        <span
                          className={`px-2 py-1 rounded ${
                            job.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {job.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded text-red-600">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'applicants' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Applicants</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                      A{i}
                    </div>
                    <div>
                      <h4 className="font-medium">Applicant Name {i}</h4>
                      <p className="text-sm text-gray-500">Applied for Software Engineer</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                      View Profile
                    </button>
                    <button className="px-4 py-2 border rounded hover:bg-gray-50">
                      Shortlist
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Application Trends</h3>
              <div className="h-64 flex items-end justify-around gap-2">
                {[65, 85, 45, 90, 70, 95, 80].map((height, i) => (
                  <div key={i} className="flex-1 bg-blue-500 rounded-t" style={{ height: `${height}%` }}></div>
                ))}
              </div>
              <div className="flex justify-around mt-2 text-xs text-gray-500">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Top Performing Jobs</h3>
              <div className="space-y-3">
                {[
                  { title: 'Software Engineer', apps: 45 },
                  { title: 'Product Manager', apps: 32 },
                  { title: 'Data Analyst', apps: 28 },
                  { title: 'UI/UX Designer', apps: 25 }
                ].map((job, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">{job.title}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(job.apps / 45) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-500">{job.apps}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-2">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xs text-green-600 mt-1">{trend}</p>
    </div>
  );
}

function ActivityItem({ text, time }) {
  return (
    <div className="flex items-start gap-3 pb-3 border-b last:border-b-0">
      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div className="flex-1">
        <p className="text-sm text-gray-700">{text}</p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  );
}








