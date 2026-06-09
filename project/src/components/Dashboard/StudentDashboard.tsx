import React from 'react';
import { BookOpen, Calendar, CreditCard, Award, Clock, Users } from 'lucide-react';
import StatCard from './StatCard';

const StudentDashboard: React.FC = () => {
  const stats = [
    { title: 'Enrolled Courses', value: '6', icon: BookOpen, color: 'blue' as const },
    { title: 'Attendance', value: '89%', icon: Calendar, color: 'green' as const },
    { title: 'CGPA', value: '8.4', icon: Award, color: 'purple' as const },
    { title: 'Pending Fees', value: '₹15,000', icon: CreditCard, color: 'yellow' as const },
  ];

  const upcomingClasses = [
    { id: 1, subject: 'Data Structures', time: '09:00 AM', instructor: 'Dr. Smith', room: 'CS-101' },
    { id: 2, subject: 'Database Systems', time: '11:00 AM', instructor: 'Prof. Johnson', room: 'CS-205' },
    { id: 3, subject: 'Web Development', time: '02:00 PM', instructor: 'Dr. Wilson', room: 'CS-301' },
  ];

  const recentGrades = [
    { id: 1, subject: 'Operating Systems', grade: 'A', score: '92/100', date: '2024-01-20' },
    { id: 2, subject: 'Computer Networks', grade: 'A-', score: '88/100', date: '2024-01-18' },
    { id: 3, subject: 'Software Engineering', grade: 'B+', score: '82/100', date: '2024-01-15' },
  ];

  const assignments = [
    { id: 1, title: 'Data Mining Project', subject: 'Data Science', due: '2024-02-15', status: 'pending' },
    { id: 2, title: 'Network Security Report', subject: 'Cybersecurity', due: '2024-02-12', status: 'submitted' },
    { id: 3, title: 'Mobile App Development', subject: 'Mobile Computing', due: '2024-02-18', status: 'pending' },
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
            <h3 className="text-lg font-semibold text-gray-900">Today's Classes</h3>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingClasses.map((class_) => (
              <div key={class_.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{class_.subject}</p>
                  <p className="text-sm text-gray-500">{class_.instructor} • {class_.room}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-blue-600">{class_.time}</p>
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mt-1"></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Grades</h3>
            <Award className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentGrades.map((grade) => (
              <div key={grade.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{grade.subject}</p>
                  <p className="text-sm text-gray-500">{grade.score}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    grade.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                    grade.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {grade.grade}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">{new Date(grade.date).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Pending Assignments</h3>
          <span className="text-sm text-gray-500">{assignments.filter(a => a.status === 'pending').length} pending</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  assignment.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {assignment.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{assignment.subject}</p>
              <p className="text-xs text-gray-500">Due: {new Date(assignment.due).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;