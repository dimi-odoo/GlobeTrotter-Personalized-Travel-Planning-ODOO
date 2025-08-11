import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, AlertTriangle, PieChart, BarChart3, Calendar, Plus } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'budget' | 'profile' | 'admin';

interface BudgetViewProps {
  onNavigate: (screen: Screen) => void;
}

const BudgetView: React.FC<BudgetViewProps> = ({ onNavigate }) => {
  const [selectedTrip, setSelectedTrip] = useState('European Adventure');
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');

  const trips = [
    { name: 'European Adventure', budget: 3200, spent: 2100 },
    { name: 'Asian Explorer', budget: 4500, spent: 850 },
    { name: 'California Coast', budget: 2800, spent: 0 }
  ];

  const budgetCategories = [
    { name: 'Accommodation', budgeted: 1200, spent: 850, color: 'bg-blue-500' },
    { name: 'Transportation', budgeted: 800, spent: 650, color: 'bg-green-500' },
    { name: 'Food & Dining', budgeted: 600, spent: 420, color: 'bg-orange-500' },
    { name: 'Activities', budgeted: 400, spent: 180, color: 'bg-purple-500' },
    { name: 'Shopping', budgeted: 200, spent: 0, color: 'bg-pink-500' }
  ];

  const dailyExpenses = [
    { date: '2024-03-15', day: 'Day 1', total: 285, categories: { accommodation: 150, food: 65, activities: 70 } },
    { date: '2024-03-16', day: 'Day 2', total: 195, categories: { food: 85, activities: 45, transport: 65 } },
    { date: '2024-03-17', day: 'Day 3', total: 340, categories: { accommodation: 150, food: 95, activities: 95 } },
    { date: '2024-03-18', day: 'Day 4', total: 220, categories: { food: 75, activities: 80, transport: 65 } },
    { date: '2024-03-19', day: 'Day 5', total: 180, categories: { food: 60, activities: 55, transport: 65 } }
  ];

  const currentTrip = trips.find(trip => trip.name === selectedTrip)!;
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const remainingBudget = currentTrip.budget - totalSpent;
  const budgetPercentage = (totalSpent / currentTrip.budget) * 100;

  const getBudgetStatus = () => {
    if (budgetPercentage > 90) return { status: 'danger', color: 'text-red-600', bgColor: 'bg-red-100' };
    if (budgetPercentage > 75) return { status: 'warning', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { status: 'good', color: 'text-green-600', bgColor: 'bg-green-100' };
  };

  const budgetStatus = getBudgetStatus();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">Trip Budget</h1>
          <p className="text-sm sm:text-base text-gray-600">Track and manage your travel expenses</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
          <select
            value={selectedTrip}
            onChange={(e) => setSelectedTrip(e.target.value)}
            className="px-4 py-2.5 sm:py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
          >
            {trips.map(trip => (
              <option key={trip.name} value={trip.name}>{trip.name}</option>
            ))}
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 sm:py-2 rounded-xl font-medium flex items-center justify-center space-x-2 transition-colors text-sm sm:text-base">
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* Budget Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600">Total Budget</p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">${currentTrip.budget.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900">${totalSpent.toLocaleString()}</p>
              <p className="text-xs sm:text-sm text-gray-500">{budgetPercentage.toFixed(1)}% of budget</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600">Remaining</p>
              <p className={`text-lg sm:text-2xl font-bold ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${Math.abs(remainingBudget).toLocaleString()}
              </p>
              <p className="text-xs sm:text-sm text-gray-500">
                {remainingBudget >= 0 ? 'Under budget' : 'Over budget'}
              </p>
            </div>
            <div className={`w-10 h-10 sm:w-12 sm:h-12 ${remainingBudget >= 0 ? 'bg-green-100' : 'bg-red-100'} rounded-lg flex items-center justify-center`}>
              {remainingBudget >= 0 ? 
                <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" /> :
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
              }
            </div>
          </div>
        </div>

        <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 ${budgetStatus.bgColor} sm:col-span-2 lg:col-span-1`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600">Budget Status</p>
              <p className={`text-lg sm:text-2xl font-bold ${budgetStatus.color} capitalize`}>
                {budgetStatus.status}
              </p>
              <p className="text-xs sm:text-sm text-gray-500">Current standing</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center">
              {budgetStatus.status === 'danger' ? 
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" /> :
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              }
            </div>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex items-center space-x-1 bg-gray-100 rounded-xl p-1 mb-6 sm:mb-8 w-full sm:w-fit">
        <button
          onClick={() => setViewMode('overview')}
          className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
            viewMode === 'overview'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setViewMode('detailed')}
          className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
            viewMode === 'detailed'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Daily Breakdown
        </button>
      </div>

      {/* Overview Mode */}
      {viewMode === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Category Breakdown */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Budget by Category</h2>
              <PieChart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            </div>
            
            <div className="space-y-3 sm:space-y-4">
              {budgetCategories.map((category, index) => {
                const percentage = (category.spent / category.budgeted) * 100;
                const isOverBudget = category.spent > category.budgeted;
                
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                        <span className="font-medium text-gray-900 text-sm sm:text-base">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <span className={`font-medium text-sm sm:text-base ${isOverBudget ? 'text-red-600' : 'text-gray-900'}`}>
                          ${category.spent}
                        </span>
                        <span className="text-gray-500 text-sm"> / ${category.budgeted}</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${isOverBudget ? 'bg-red-500' : category.color}`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm text-gray-500">
                      <span>{percentage.toFixed(1)}% used</span>
                      <span>{isOverBudget ? `$${category.spent - category.budgeted} over` : `$${category.budgeted - category.spent} remaining`}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Budget Alerts */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Budget Alerts</h2>
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
            </div>

            <div className="space-y-3 sm:space-y-4">
              {budgetCategories
                .filter(cat => (cat.spent / cat.budgeted) > 0.75)
                .map((category, index) => {
                  const percentage = (category.spent / category.budgeted) * 100;
                  const isOverBudget = category.spent > category.budgeted;
                  
                  return (
                    <div key={index} className={`p-3 sm:p-4 rounded-lg border-l-4 ${
                      isOverBudget ? 'bg-red-50 border-red-500' : 'bg-yellow-50 border-yellow-500'
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        <AlertTriangle className={`w-3 h-3 sm:w-4 sm:h-4 ${isOverBudget ? 'text-red-600' : 'text-yellow-600'}`} />
                        <span className={`font-medium text-sm ${isOverBudget ? 'text-red-800' : 'text-yellow-800'}`}>
                          {category.name} {isOverBudget ? 'Over Budget' : 'Alert'}
                        </span>
                      </div>
                      <p className={`text-xs sm:text-sm ${isOverBudget ? 'text-red-700' : 'text-yellow-700'}`}>
                        {isOverBudget 
                          ? `Exceeded budget by $${category.spent - category.budgeted}`
                          : `${percentage.toFixed(0)}% of budget used - approaching limit`
                        }
                      </p>
                    </div>
                  );
                })}

              {budgetCategories.filter(cat => (cat.spent / cat.budgeted) > 0.75).length === 0 && (
                <div className="text-center py-6 sm:py-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingDown className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                  </div>
                  <p className="text-sm sm:text-base text-gray-600">All categories are within budget</p>
                  <p className="text-xs sm:text-sm text-gray-500">Keep up the good spending habits!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Detailed Mode */}
      {viewMode === 'detailed' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Daily Expenses</h2>
            <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </div>

          <div className="space-y-3 sm:space-y-4">
            {dailyExpenses.map((day, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2 sm:gap-0">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm sm:text-base">{day.day}</h3>
                      <p className="text-xs sm:text-sm text-gray-600">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg sm:text-xl font-bold text-gray-900">${day.total}</p>
                    <p className="text-xs sm:text-sm text-gray-500">total spent</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {Object.entries(day.categories).map(([category, amount]) => (
                    <div key={category} className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs sm:text-sm font-medium text-gray-700 capitalize">{category}</p>
                      <p className="text-sm sm:text-lg font-bold text-blue-600">${amount}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-colors text-sm sm:text-base">
              Load More Days
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetView;
