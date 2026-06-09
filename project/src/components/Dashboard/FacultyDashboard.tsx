import React from 'react';
import { BookOpen, Users, Calendar, FileText, Clock, Award } from 'lucide-react';
import StatCard from './StatCard';

const FacultyDashboard: React.FC = () => {
  const stats = [
    { title: 'My Courses', value: '4', icon: BookOpen, color: 'blue' as const },
    { title: 'Total Students', value: '156', icon: Users, color: 'green' as const },
    { title: 'Classes This Week', value: '12', icon: Calendar, color: 'purple' as const },
    { title: 'Pending Evaluations', value: '23', icon: FileText, color: 'yellow' as const },
  ];

  const todaySchedule = [
    { id: 1, course: 'Data Structures', time: '09:00 AM', class: 'CS-101', students: 45 },
    { id: 2, course: 'Algorithms', time: '11:00 AM', class: 'CS-201', students: 38 },
    { id: 3, course: 'Software Engineering', time: '02:00 PM', class: 'CS-301', students: 42 },
  ];

  const recentSubmissions = [
    { id: 1, assignment: 'Data Mining Project', course: 'Data Science', submitted: 28, total: 35, deadline: '2024-02-15' },
    { id: 2, assignment: 'Network Analysis', course: 'Computer Networks', submitted: 32, total: 38, deadline: '2024-02-12' },
    { id: 3, assignment: 'Mobile App UI', course: 'Mobile Development', submitted: 25, total: 42, deadline: '2024-02-18' },
  ];

  const coursePerformance = [
    { course: 'Data Structures', average: 85, students: 45, attendance: '92%' },
    { course: 'Algorithms', average: 78, students: 38, attendance: '88%' },
    { course: 'Software Engineering', average: 82, students: 42, attendance: '90%' },
    { course: 'Database Systems', average: 80, students: 40, attendance: '85%' },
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
            <h3 className="text-lg font-semibold text-gray-900">Today's Schedule</h3>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {todaySchedule.map((schedule) => (
              <div key={schedule.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{schedule.course}</p>
                  <p className="text-sm text-gray-500">{schedule.class} • {schedule.students} students</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-blue-600">{schedule.time}</p>
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mt-1"></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Submissions</h3>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentSubmissions.map((submission) => (
              <div key={submission.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{submission.assignment}</p>
                  <span className="text-sm text-gray-500">{submission.course}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(submission.submitted / submission.total) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">
                      {submission.submitted}/{submission.total}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    Due: {new Date(submission.deadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Course Performance</h3>
          <Award className="w-5 h-5 text-gray-400" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Course</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Students</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Average Score</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Attendance</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {coursePerformance.map((course, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{course.course}</td>
                  <td className="py-3 px-4 text-gray-600">{course.students}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      course.average >= 85 ? 'bg-green-100 text-green-700' :
                      course.average >= 75 ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {course.average}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{course.attendance}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;