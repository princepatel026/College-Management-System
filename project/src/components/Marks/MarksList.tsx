import React, { useState } from 'react';
import { Search, Plus, Edit, Download, Filter, Award, X } from 'lucide-react';
import { Marks } from '../../types';

const MarksList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [marks, setMarks] = useState<Marks[]>([
    {
      id: '1',
      studentId: '1',
      studentName: 'John Doe',
      courseId: '1',
      courseName: 'Data Structures and Algorithms',
      internal: 85,
      external: 88,
      total: 173,
      grade: 'A',
      semester: 5,
      year: 3
    },
    {
      id: '2',
      studentId: '1',
      studentName: 'John Doe',
      courseId: '2',
      courseName: 'Database Management Systems',
      internal: 78,
      external: 82,
      total: 160,
      grade: 'B+',
      semester: 5,
      year: 3
    },
    {
      id: '3',
      studentId: '2',
      studentName: 'Jane Smith',
      courseId: '1',
      courseName: 'Data Structures and Algorithms',
      internal: 92,
      external: 95,
      total: 187,
      grade: 'A+',
      semester: 5,
      year: 3
    }
  ]);

  const [newMark, setNewMark] = useState({
    studentName: '',
    courseName: '',
    internal: 0,
    external: 0,
    semester: 1,
    year: 1
  });

  const courses = [...new Set(marks.map(m => m.courseName))];
  const semesters = [...new Set(marks.map(m => m.semester))].sort();

  const filteredMarks = marks.filter(mark => {
    const matchesSearch = mark.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mark.courseName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSemester = !selectedSemester || mark.semester.toString() === selectedSemester;
    const matchesCourse = !selectedCourse || mark.courseName === selectedCourse;
    
    return matchesSearch && matchesSemester && matchesCourse;
  });

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'bg-green-100 text-green-700';
      case 'A': return 'bg-green-100 text-green-700';
      case 'B+': return 'bg-blue-100 text-blue-700';
      case 'B': return 'bg-blue-100 text-blue-700';
      case 'C+': return 'bg-yellow-100 text-yellow-700';
      case 'C': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-red-100 text-red-700';
    }
  };

  const calculateGrade = (total: number) => {
    if (total >= 180) return 'A+';
    if (total >= 160) return 'A';
    if (total >= 140) return 'B+';
    if (total >= 120) return 'B';
    if (total >= 100) return 'C+';
    if (total >= 80) return 'C';
    return 'F';
  };

  const handleAddMark = (e: React.FormEvent) => {
    e.preventDefault();
    const total = newMark.internal + newMark.external;
    const grade = calculateGrade(total);
    
    const mark: Marks = {
      id: Date.now().toString(),
      studentId: Date.now().toString(),
      courseId: Date.now().toString(),
      total,
      grade,
      ...newMark
    };
    
    setMarks([...marks, mark]);
    setNewMark({
      studentName: '',
      courseName: '',
      internal: 0,
      external: 0,
      semester: 1,
      year: 1
    });
    setShowAddModal(false);
  };

  const handleExport = () => {
    const csvContent = [
      ['Student Name', 'Course', 'Internal', 'External', 'Total', 'Grade', 'Semester'],
      ...filteredMarks.map(mark => [
        mark.studentName,
        mark.courseName,
        mark.internal,
        mark.external,
        mark.total,
        mark.grade,
        mark.semester
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'marks_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Student Marks</h2>
          <p className="text-gray-600">Track and manage student academic performance</p>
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
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Marks</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search by student or course..."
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
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
            
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Semesters</option>
              {semesters.map(sem => (
                <option key={sem} value={sem}>Semester {sem}</option>
              ))}
            </select>
            
            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Course</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Internal</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">External</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Total</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Grade</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Semester</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMarks.map((mark) => (
                <tr key={mark.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">
                          {mark.studentName.charAt(0)}
                        </span>
                      </div>
                      <span className="font-medium text-gray-900">{mark.studentName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{mark.courseName}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {mark.internal}/100
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                      {mark.external}/100
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-900">{mark.total}/200</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(mark.grade)}`}>
                      {mark.grade}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">Semester {mark.semester}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 text-gray-500 hover:text-blue-600 transition-colors">
                        <Award className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-500 hover:text-green-600 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredMarks.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No marks found matching your criteria.</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Grade Distribution</h3>
            <Award className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">A+ Grade</span>
              <span className="text-sm font-medium text-green-600">15%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">A Grade</span>
              <span className="text-sm font-medium text-green-600">25%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">B+ Grade</span>
              <span className="text-sm font-medium text-blue-600">30%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">B Grade</span>
              <span className="text-sm font-medium text-blue-600">20%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Below B</span>
              <span className="text-sm font-medium text-yellow-600">10%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Performers</h3>
            <Award className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-yellow-600">1</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Jane Smith</p>
                <p className="text-xs text-gray-500">CGPA: 9.2</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-gray-600">2</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">John Doe</p>
                <p className="text-xs text-gray-500">CGPA: 8.9</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-orange-600">3</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Mike Johnson</p>
                <p className="text-xs text-gray-500">CGPA: 8.7</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Class Average</h3>
            <Award className="w-5 h-5 text-blue-500" />
          </div>
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">8.2</div>
              <p className="text-sm text-gray-500">Overall CGPA</p>
            </div>
            <div className="pt-3 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Internal Avg:</span>
                <span className="font-medium">85%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">External Avg:</span>
                <span className="font-medium">88%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Marks Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Add Student Marks</h3>
              <button onClick={() => setShowAddModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <form onSubmit={handleAddMark} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                <input
                  type="text"
                  required
                  value={newMark.studentName}
                  onChange={(e) => setNewMark({...newMark, studentName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter student name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                <input
                  type="text"
                  required
                  value={newMark.courseName}
                  onChange={(e) => setNewMark({...newMark, courseName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter course name"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Internal Marks</label>
                  <input
                    type="number"
                    required
                    min="0"
                    max="100"
                    value={newMark.internal}
                    onChange={(e) => setNewMark({...newMark, internal: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">External Marks</label>
                  <input
                    type="number"
                    required
                    min="0"
                    max="100"
                    value={newMark.external}
                    onChange={(e) => setNewMark({...newMark, external: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
                  <select
                    value={newMark.semester}
                    onChange={(e) => setNewMark({...newMark, semester: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {[1,2,3,4,5,6,7,8].map(sem => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                  <select
                    value={newMark.year}
                    onChange={(e) => setNewMark({...newMark, year: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value={1}>1st Year</option>
                    <option value={2}>2nd Year</option>
                    <option value={3}>3rd Year</option>
                    <option value={4}>4th Year</option>
                  </select>
                </div>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>Total Marks:</span>
                  <span className="font-medium">{newMark.internal + newMark.external}/200</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Grade:</span>
                  <span className="font-medium">{calculateGrade(newMark.internal + newMark.external)}</span>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Marks
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarksList;