import React from 'react';
import { Users, BookOpen, GraduationCap, CreditCard, TrendingUp, Calendar } from 'lucide-react';
import StatCard from './StatCard';

const AdminDashboard: React.FC = () => {
  const stats = [
    { title: 'Total Students', value: '2,845', icon: Users, color: 'blue' as const, change: '+12%', trend: 'up' as const },
    { title: 'Total Faculty', value: '124', icon: GraduationCap, color: 'green' as const, change: '+3%', trend: 'up' as const },
    { title: 'Active Courses', value: '87', icon: BookOpen, color: 'purple' as const, change: '+5%', trend: 'up' as const },
    { title: 'Fee Collection', value: '₹45.2L', icon: CreditCard, color: 'yellow' as const, change: '+8%', trend: 'up' as const },
  ];

  const recentActivities = [
    { id: 1, action: 'New student admission', student: 'John Doe', time: '2 hours ago', type: 'admission' },
    { id: 2, action: 'Fee payment received', student: 'Jane Smith', time: '4 hours ago', type: 'payment' },
    { id: 3, action: 'Course enrollment', student: 'Mike Johnson', time: '6 hours ago', type: 'enrollment' },
    { id: 4, action: 'Faculty profile updated', student: 'Dr. Sarah Wilson', time: '8 hours ago', type: 'update' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Mid-term Examinations', date: '2024-02-15', type: 'exam' },
    { id: 2, title: 'Faculty Meeting', date: '2024-02-10', type: 'meeting' },
    { id: 3, title: 'Admission Deadline', date: '2024-02-20', type: 'deadline' },
    { id: 4, title: 'Cultural Festival', date: '2024-02-25', type: 'event' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700">View all</button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'admission' ? 'bg-green-500' :
                  activity.type === 'payment' ? 'bg-blue-500' :
                  activity.type === 'enrollment' ? 'bg-purple-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.student}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-500">{new Date(event.date).toLocaleDateString()}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  event.type === 'exam' ? 'bg-red-100 text-red-700' :
                  event.type === 'meeting' ? 'bg-blue-100 text-blue-700' :
                  event.type === 'deadline' ? 'bg-yellow-100 text-yellow-700' : 'bg-purple-100 text-purple-700'
                }`}>
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Performance Overview</h3>
          <TrendingUp className="w-5 h-5 text-green-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-3">
              <span className="text-2xl font-bold text-green-600">85%</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Student Satisfaction</p>
            <p className="text-xs text-gray-500">Based on feedback</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-3">
              <span className="text-2xl font-bold text-blue-600">92%</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Attendance Rate</p>
            <p className="text-xs text-gray-500">Current semester</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-3">
              <span className="text-2xl font-bold text-purple-600">78%</span>
            </div>
            <p className="text-sm font-medium text-gray-900">Fee Collection</p>
            <p className="text-xs text-gray-500">This academic year</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;