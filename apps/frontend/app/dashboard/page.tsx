'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AddExpenseModal from '../components/AddExpenseModal';

interface Expense {
  id: string;
  merchant: string;
  amount: string;
  category: string;
  date: string;
  status: 'DRAFT' | 'PENDING' | 'APPROVED';
}

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  company: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token) {
      router.push('/auth');
      return;
    }

    if (userData) {
      setUser(JSON.parse(userData));
    }

    fetchExpenses(token);
  }, [router]);

  const fetchExpenses = async (token: string) => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/expenses', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          router.push('/auth');
          return;
        }
        throw new Error('Failed to fetch');
      }

      const data = await response.json();
      setExpenses(data.expenses || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (newExpense: any) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await fetch('http://localhost:3001/api/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newExpense)
      });

      if (!response.ok) throw new Error('Failed to add expense');
      
      const data = await response.json();
      setExpenses([data.expense, ...expenses]);
    } catch (err) {
      console.error('Error adding expense:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/auth');
  };

  const handleSubmitExpense = async (id: string) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await fetch(`http://localhost:3001/api/expenses/${id}/submit`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) throw new Error('Failed to submit');
      
      const data = await response.json();
      setExpenses(expenses.map(e => e.id === id ? { ...e, status: 'PENDING' } : e));
    } catch (err) {
      console.error('Error submitting expense:', err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'DRAFT':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ExpenseTrack Pro
            </h1>
            {user && <p className="text-sm text-gray-500">{user.company}</p>}
          </div>
          <div className="flex gap-4 items-center">
            {user && (
              <div className="text-right">
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
            )}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
            >
              + Add Expense
            </button>
            <button 
              onClick={handleLogout}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-2">Total Expenses</p>
            <p className="text-3xl font-bold text-gray-900">
              ${expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0).toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-2">{expenses.length} transactions</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-2">Pending Approval</p>
            <p className="text-3xl font-bold text-yellow-600">
              ${expenses
                .filter(e => e.status === 'PENDING')
                .reduce((sum, e) => sum + parseFloat(e.amount), 0)
                .toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {expenses.filter(e => e.status === 'PENDING').length} items
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-2">Approved</p>
            <p className="text-3xl font-bold text-green-600">
              ${expenses
                .filter(e => e.status === 'APPROVED')
                .reduce((sum, e) => sum + parseFloat(e.amount), 0)
                .toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {expenses.filter(e => e.status === 'APPROVED').length} items
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm mb-2">Draft</p>
            <p className="text-3xl font-bold text-gray-600">
              ${expenses
                .filter(e => e.status === 'DRAFT')
                .reduce((sum, e) => sum + parseFloat(e.amount), 0)
                .toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {expenses.filter(e => e.status === 'DRAFT').length} items
            </p>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">My Expenses</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">Loading expenses...</p>
            </div>
          ) : error ? (
            <div className="p-12 text-center">
              <p className="text-red-600">Error: {error}</p>
            </div>
          ) : expenses.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">No expenses yet. Create one to get started!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Merchant</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {expenses.map(expense => (
                    <tr key={expense.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">{expense.merchant}</td>
                      <td className="px-6 py-4 text-gray-600">{expense.category}</td>
                      <td className="px-6 py-4 font-semibold text-gray-900">${parseFloat(expense.amount).toFixed(2)}</td>
                      <td className="px-6 py-4 text-gray-600">{new Date(expense.date).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
                          {expense.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {expense.status === 'DRAFT' && (
                          <button 
                            onClick={() => handleSubmitExpense(expense.id)}
                            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                          >
                            Submit
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Add Expense Modal */}
      <AddExpenseModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddExpense}
      />
    </div>
  );
}
