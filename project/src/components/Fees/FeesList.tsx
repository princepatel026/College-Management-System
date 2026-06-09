import React, { useState } from 'react';
import { Search, Plus, Download, Filter, CreditCard, AlertCircle, X } from 'lucide-react';
import { FeeRecord } from '../../types';

const FeesList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeeRecord | null>(null);

  const [fees, setFees] = useState<FeeRecord[]>([
    {
      id: '1',
      studentId: '1',
      studentName: 'John Doe',
      academicYear: '2023-24',
      semester: 5,
      totalFee: 50000,
      paidAmount: 35000,
      dueAmount: 15000,
      dueDate: '2024-02-15',
      status: 'partial',
      lastPaymentDate: '2024-01-10'
    },
    {
      id: '2',
      studentId: '2',
      studentName: 'Jane Smith',
      academicYear: '2023-24',
      semester: 5,
      totalFee: 50000,
      paidAmount: 50000,
      dueAmount: 0,
      dueDate: '2024-02-15',
      status: 'paid',
      lastPaymentDate: '2024-01-05'
    },
    {
      id: '3',
      studentId: '3',
      studentName: 'Mike Johnson',
      academicYear: '2023-24',
      semester: 3,
      totalFee: 45000,
      paidAmount: 0,
      dueAmount: 45000,
      dueDate: '2024-01-20',
      status: 'overdue'
    }
  ]);

  const [paymentAmount, setPaymentAmount] = useState(0);

  const semesters = [...new Set(fees.map(f => f.semester))].sort();
  const statuses = ['paid', 'partial', 'overdue'];

  const filteredFees = fees.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !selectedStatus || fee.status === selectedStatus;
    const matchesSemester = !selectedSemester || fee.semester.toString() === selectedSemester;
    
    return matchesSearch && matchesStatus && matchesSemester;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-700';
      case 'partial': return 'bg-yellow-100 text-yellow-700';
      case 'overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CreditCard className="w-4 h-4" />;
      case 'partial': return <AlertCircle className="w-4 h-4" />;
      case 'overdue': return <AlertCircle className="w-4 h-4" />;
      default: return <CreditCard className="w-4 h-4" />;
    }
  };

  const totalCollection = filteredFees.reduce((sum, fee) => sum + fee.paidAmount, 0);
  const totalDue = filteredFees.reduce((sum, fee) => sum + fee.dueAmount, 0);
  const overdueCount = filteredFees.filter(fee => fee.status === 'overdue').length;

  const handleRecordPayment = (fee: FeeRecord) => {
    setSelectedFee(fee);
    setPaymentAmount(fee.dueAmount);
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFee && paymentAmount > 0) {
      const updatedFee = {
        ...selectedFee,
        paidAmount: selectedFee.paidAmount + paymentAmount,
        dueAmount: selectedFee.dueAmount - paymentAmount,
        lastPaymentDate: new Date().toISOString().split('T')[0]
      };
      
      if (updatedFee.dueAmount <= 0) {
        updatedFee.status = 'paid';
        updatedFee.dueAmount = 0;
      } else {
        updatedFee.status = 'partial';
      }

      setFees(fees.map(f => f.id === selectedFee.id ? updatedFee : f));
      setShowPaymentModal(false);
      setSelectedFee(null);
      setPaymentAmount(0);
    }
  };

  const handleExport = () => {
    const csvContent = [
      ['Student Name', 'Academic Year', 'Semester', 'Total Fee', 'Paid Amount', 'Due Amount', 'Status', 'Due Date'],
      ...filteredFees.map(fee => [
        fee.studentName,
        fee.academicYear,
        fee.semester,
        fee.totalFee,
        fee.paidAmount,
        fee.dueAmount,
        fee.status,
        fee.dueDate
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fees_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Fee Management</h2>
          <p className="text-gray-600">Track student fee payments and dues</p>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleExport}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Collection</p>
              <p className="text-2xl font-bold text-green-600">₹{totalCollection.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Due</p>
              <p className="text-2xl font-bold text-red-600">₹{totalDue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue Payments</p>
              <p className="text-2xl font-bold text-yellow-600">{overdueCount}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Collection Rate</p>
              <p className="text-2xl font-bold text-blue-600">
                {Math.round((totalCollection / (totalCollection + totalDue)) * 100)}%
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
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
                <th className="text-left py-3 px-4 font-medium text-gray-700">Academic Year</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Semester</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Total Fee</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Paid</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Due</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Due Date</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFees.map((fee) => (
                <tr key={fee.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">
                          {fee.studentName.charAt(0)}
                        </span>
                      </div>
                      <span className="font-medium text-gray-900">{fee.studentName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{fee.academicYear}</td>
                  <td className="py-3 px-4 text-gray-600">{fee.semester}</td>
                  <td className="py-3 px-4 font-medium">₹{fee.totalFee.toLocaleString()}</td>
                  <td className="py-3 px-4 text-green-600 font-medium">₹{fee.paidAmount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-red-600 font-medium">₹{fee.dueAmount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(fee.dueDate).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 w-fit ${getStatusColor(fee.status)}`}>
                      {getStatusIcon(fee.status)}
                      <span>{fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}</span>
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      {fee.status !== 'paid' && (
                        <button 
                          onClick={() => handleRecordPayment(fee)}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs hover:bg-blue-200 transition-colors"
                        >
                          Payment
                        </button>
                      )}
                      <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs hover:bg-gray-200 transition-colors">
                        Invoice
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredFees.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No fee records found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Record Payment Modal */}
      {showPaymentModal && selectedFee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Record Payment</h3>
              <button onClick={() => setShowPaymentModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">{selectedFee.studentName}</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Academic Year:</span>
                    <span>{selectedFee.academicYear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Semester:</span>
                    <span>{selectedFee.semester}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Fee:</span>
                    <span>₹{selectedFee.totalFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paid Amount:</span>
                    <span className="text-green-600">₹{selectedFee.paidAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Due Amount:</span>
                    <span className="text-red-600">₹{selectedFee.dueAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Amount</label>
                <input
                  type="number"
                  required
                  min="1"
                  max={selectedFee.dueAmount}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter payment amount"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Maximum: ₹{selectedFee.dueAmount.toLocaleString()}
                </p>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>Remaining Due:</span>
                  <span className="font-medium">
                    ₹{Math.max(0, selectedFee.dueAmount - paymentAmount).toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeesList;