'use client';

import { useState, useEffect } from 'react';
import GlassContainer from './GlassContainer';

interface FilterPanelProps {
  onFilterChange: (filters: {
    search?: string;
    priority?: string;
    tagId?: number;
    completed?: boolean;
    sortBy?: string;
    sortOrder?: string;
  }) => void;
}

export default function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('');
  const [tagId, setTagId] = useState<number | undefined>(undefined);
  const [completed, setCompleted] = useState<boolean | undefined>(undefined);
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('asc');

  // Apply filters whenever any filter value changes
  useEffect(() => {
    onFilterChange({
      search: search || undefined,
      priority: priority || undefined,
      tagId: tagId || undefined,
      completed: completed === undefined ? undefined : completed,
      sortBy: sortBy || undefined,
      sortOrder: sortOrder || undefined,
    });
  }, [search, priority, tagId, completed, sortBy, sortOrder, onFilterChange]);

  const handleClearFilters = () => {
    setSearch('');
    setPriority('');
    setTagId(undefined);
    setCompleted(undefined);
    setSortBy('created_at');
    setSortOrder('asc');
  };

  return (
    <GlassContainer className="p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Filter & Sort Tasks</h2>
      
      <div className="space-y-4">
        {/* Search */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Search in title or description"
          />
        </div>

        {/* Priority Filter */}
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        {/* Tag Filter */}
        <div>
          <label htmlFor="tagId" className="block text-sm font-medium text-gray-700 mb-1">
            Tag
          </label>
          <select
            id="tagId"
            value={tagId || ''}
            onChange={(e) => setTagId(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All Tags</option>
            <option value="1">Work</option>
            <option value="2">Personal</option>
            <option value="3">Urgent</option>
          </select>
        </div>

        {/* Completion Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <div className="flex space-x-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                checked={completed === undefined}
                onChange={() => setCompleted(undefined)}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-sm text-gray-700">All</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                checked={completed === true}
                onChange={() => setCompleted(true)}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-sm text-gray-700">Completed</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                checked={completed === false}
                onChange={() => setCompleted(false)}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-sm text-gray-700">Pending</span>
            </label>
          </div>
        </div>

        {/* Sorting */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="created_at">Created Date</option>
              <option value="due_date">Due Date</option>
              <option value="priority">Priority</option>
              <option value="title">Title</option>
            </select>
          </div>
          <div>
            <label htmlFor="sortOrder" className="block text-sm font-medium text-gray-700 mb-1">
              Order
            </label>
            <select
              id="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleClearFilters}
            className="w-full px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </GlassContainer>
  );
}