import React, { useState } from 'react';
import { Search, Plus, Calendar, Users, Download, Filter, X, Check, Clock, UserX, Edit, Eye } from 'lucide-react';
import { Attendance } from '../../types';

const AttendanceList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showMarkModal, setShowMarkModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [viewMode, setViewMode] = useState<'daily' | 'summary'>('daily');

  const [attendanceRecords, setAttendanceRecords] = useState<Attendance[]>([
    {
      id: '1',
      studentId: '1',
      studentName: 'John Doe',
      courseId: '1',
      courseName: 'Data Structures and Algorithms',
      date: '2024-02-15',
      status: 'present',
      remarks: ''
    },
    {
      id: '2',
      studentId: '2',
      studentName: 'Jane Smith',
      courseId: '1',
      courseName: 'Data Structures and Algorithms',
      date: '2024-02-15',
      status: 'present',
      remarks: ''
    },
    {
      id: '3',
      studentId: '3',
      studentName: 'Mike Johnson',
      courseId: '1',
      courseName: 'Data Structures and Algorithms',
      date: '2024-02-15',
      status: 'absent',
      remarks: 'Sick leave'
    },
    {
      id: '4',
      studentId: '1',
      studentName: 'John Doe',
      courseId: '2',
      courseName: 'Database Management Systems',
      date: '2024-02-14',
      status: 'late',
      remarks: 'Traffic delay'
    }
  ]);

  const [bulkAttendance, setBulkAttendance] = useState<{[key: string]: 'present' | 'absent' | 'late'}>({});

  const courses = [
    { id: '1', name: 'Data Structures and Algorithms', code: 'CS301' },
    { id: '2', name: 'Database Management Systems', code: 'CS302' },
    { id: '3', name: 'Digital Electronics', code: 'EE201' },
    { id: '4', name: 'Software Engineering', code: 'CS401' }
  ];

  const students = [
    { id: '1', name: 'John Doe', studentId: 'CS2021001' },
    { id: '2', name: 'Jane Smith', studentId: 'CS2020045' },
    { id: '3', name: 'Mike Johnson', studentId: 'EE2022012' },
    { id: '4', name: 'Sarah Wilson', studentId: 'CS2021002' },
    { id: '5', name: 'David Brown', studentId: 'EE2021003' }
  ];

  const filteredRecords = attendanceRecords.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.courseName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = !selectedCourse || record.courseId === selectedCourse;
    const matchesDate = !selectedDate || record.date === selectedDate;
    const matchesStatus = !selectedStatus || record.status === selectedStatus;
    
    return matchesSearch && matchesCourse && matchesDate && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present': return <Check className="w-4 h-4" />;
      case 'absent': return <UserX className="w-4 h-4" />;
      case 'late': return <Clock className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-700';
      case 'absent': return 'bg-red-100 text-red-700';
      case 'late': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const calculateAttendanceStats = () => {
    const total = filteredRecords.length;
    const present = filteredRecords.filter(r => r.status === 'present').length;
    const absent = filteredRecords.filter(r => r.status === 'absent').length;
    const late = filteredRecords.filter(r => r.status === 'late').length;
    const percentage = total > 0 ? Math.round(((present + late * 0.5) / total) * 100) : 0;

    return { total, present, absent, late, percentage };
  };

  const stats = calculateAttendanceStats();

  const handleBulkAttendance = () => {
    if (!selectedCourse || !selectedDate) {
      alert('Please select a course and date');
      return;
    }

    // Initialize bulk attendance for all students
    const courseStudents = students.reduce((acc, student) => {
      acc[student.id] = 'present';
      return acc;
    }, {} as {[key: string]: 'present' | 'absent' | 'late'});

    setBulkAttendance(courseStudents);
    setShowBulkModal(true);
  };

  const saveBulkAttendance = () => {
    const course = courses.find(c => c.id === selectedCourse);
    if (!course) return;

    const newRecords = Object.entries(bulkAttendance).map(([studentId, status]) => {
      const student = students.find(s => s.id === studentId);
      if (!student) return null;

      return {
        id: `${studentId}-${selectedCourse}-${selectedDate}`,
        studentId,
        studentName: student.name,
        courseId: selectedCourse,
        courseName: course.name,
        date: selectedDate,
        status,
        remarks: ''
      };
    }).filter(Boolean) as Attendance[];

    // Remove existing records for the same date and course
    const filteredExisting = attendanceRecords.filter(
      record => !(record.date === selectedDate && record.courseId === selectedCourse)
    );

    setAttendanceRecords([...filteredExisting, ...newRecords]);
    setShowBulkModal(false);
    setBulkAttendance({});
  };

  const updateAttendanceStatus = (recordId: string, newStatus: 'present' | 'absent' | 'late') => {
    setAttendanceRecords(records =>
      records.map(record =>
        record.id === recordId ? { ...record, status: newStatus } : record
      )
    );
  };

  const handleExport = () => {
    const csvContent = [
      ['Date', 'Student Name', 'Course', 'Status', 'Remarks'],
      ...filteredRecords.map(record => [
        record.date,
        record.studentName,
        record.courseName,
        record.status,
        record.remarks || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_report_${selectedDate}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getAttendanceSummary = () => {
    const summary: {[key: string]: {present: number, absent: number, late: number, total: number}} = {};
    
    attendanceRecords.forEach(record => {
      if (!summary[record.studentName]) {
        summary[record.studentName] = { present: 0, absent: 0, late: 0, total: 0 };
      }
      summary[record.studentName][record.status]++;
      summary[record.studentName].total++;
    });

    return Object.entries(summary).map(([studentName, stats]) => ({
      studentName,
      ...stats,
      percentage: Math.round(((stats.present + stats.late * 0.5) / stats.total) * 100)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Attendance Management</h2>
          <p className="text-gray-600">Track and manage student attendance records</p>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleExport}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button 
            onClick={handleBulkAttendance}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Mark Attendance</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Records</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Present</p>
              <p className="text-2xl font-bold text-green-600">{stats.present}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Check className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <UserX className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Late</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Attendance Rate</p>
              <p className="text-2xl font-bold text-blue-600">{stats.percentage}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setViewMode('daily')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'daily'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Daily View
            </button>
            <button
              onClick={() => setViewMode('summary')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'summary'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Summary View
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search students or courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Courses</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>{course.name}</option>
              ))}
            </select>
            
            {viewMode === 'daily' && (
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
            
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
            </select>
            
            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Daily View */}
        {viewMode === 'daily' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Course</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Remarks</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">
                            {record.studentName.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">{record.studentName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{record.courseName}</td>
                    <td className="py-3 px-4 text-gray-600">
                      {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 w-fit ${getStatusColor(record.status)}`}>
                        {getStatusIcon(record.status)}
                        <span>{record.status.charAt(0).toUpperCase() + record.status.slice(1)}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{record.remarks || '-'}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => updateAttendanceStatus(record.id, 'present')}
                          className={`p-1 rounded transition-colors ${
                            record.status === 'present' 
                              ? 'bg-green-100 text-green-600' 
                              : 'text-gray-400 hover:text-green-600'
                          }`}
                          title="Mark Present"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => updateAttendanceStatus(record.id, 'absent')}
                          className={`p-1 rounded transition-colors ${
                            record.status === 'absent' 
                              ? 'bg-red-100 text-red-600' 
                              : 'text-gray-400 hover:text-red-600'
                          }`}
                          title="Mark Absent"
                        >
                          <UserX className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => updateAttendanceStatus(record.id, 'late')}
                          className={`p-1 rounded transition-colors ${
                            record.status === 'late' 
                              ? 'bg-yellow-100 text-yellow-600' 
                              : 'text-gray-400 hover:text-yellow-600'
                          }`}
                          title="Mark Late"
                        >
                          <Clock className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No attendance records found for the selected criteria.</p>
              </div>
            )}
          </div>
        )}

        {/* Summary View */}
        {viewMode === 'summary' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Total Classes</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Present</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Absent</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Late</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Attendance %</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {getAttendanceSummary().map((summary, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">
                            {summary.studentName.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">{summary.studentName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{summary.total}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                        {summary.present}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                        {summary.absent}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                        {summary.late}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              summary.percentage >= 75 ? 'bg-green-500' :
                              summary.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${summary.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{summary.percentage}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        summary.percentage >= 75 ? 'bg-green-100 text-green-700' :
                        summary.percentage >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {summary.percentage >= 75 ? 'Good' : summary.percentage >= 60 ? 'Average' : 'Poor'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bulk Attendance Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Mark Attendance</h3>
              <button onClick={() => setShowBulkModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Course</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>{course.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-gray-900">Student Attendance</h4>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      const allPresent = Object.keys(bulkAttendance).reduce((acc, studentId) => {
                        acc[studentId] = 'present';
                        return acc;
                      }, {} as {[key: string]: 'present' | 'absent' | 'late'});
                      setBulkAttendance(allPresent);
                    }}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200 transition-colors"
                  >
                    Mark All Present
                  </button>
                  <button
                    onClick={() => {
                      const allAbsent = Object.keys(bulkAttendance).reduce((acc, studentId) => {
                        acc[studentId] = 'absent';
                        return acc;
                      }, {} as {[key: string]: 'present' | 'absent' | 'late'});
                      setBulkAttendance(allAbsent);
                    }}
                    className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition-colors"
                  >
                    Mark All Absent
                  </button>
                </div>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {students.map(student => (
                  <div key={student.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">
                          {student.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-500">{student.studentId}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setBulkAttendance({...bulkAttendance, [student.id]: 'present'})}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                          bulkAttendance[student.id] === 'present'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => setBulkAttendance({...bulkAttendance, [student.id]: 'absent'})}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                          bulkAttendance[student.id] === 'absent'
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-red-100'
                        }`}
                      >
                        Absent
                      </button>
                      <button
                        onClick={() => setBulkAttendance({...bulkAttendance, [student.id]: 'late'})}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                          bulkAttendance[student.id] === 'late'
                            ? 'bg-yellow-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-yellow-100'
                        }`}
                      >
                        Late
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button
                onClick={() => setShowBulkModal(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={saveBulkAttendance}
                disabled={!selectedCourse || !selectedDate}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Attendance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceList;