'use client';

import { Task, Tag, getAllTags } from '@/lib/api';
import GlassContainer from './GlassContainer';
import { useState, useEffect } from 'react';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number, isCompleted: boolean) => void;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export default function TaskCard({ task, onToggleComplete, onDelete, onEdit }: TaskCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localTask, setLocalTask] = useState(task);
  const [tags, setTags] = useState<Tag[]>([]);
  
  // Load tags when component mounts
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const tagsData = await getAllTags();
        setTags(tagsData);
      } catch (err) {
        console.error('Error fetching tags:', err);
      }
    };

    fetchTags();
  }, []);

  const handleToggleComplete = async () => {
    // Optimistic update: immediately update UI
    const newStatus = !localTask.is_completed;
    setLocalTask(prev => ({ ...prev, is_completed: newStatus }));
    
    setIsUpdating(true);
    setError(null);
    try {
      await onToggleComplete(localTask.id, newStatus);
    } catch (error) {
      // If API call fails, revert the optimistic update
      setLocalTask(prev => ({ ...prev, is_completed: !newStatus }));
      setError('Failed to update task completion status');
      console.error('Error updating task completion:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await onDelete(localTask.id);
    } catch (error) {
      setError('Failed to delete task');
      console.error('Error deleting task:', error);
      setIsDeleting(false);
    }
  };

  // Priority color mapping
  const priorityColors: Record<string, string> = {
    'Low': 'border-green-400',
    'Medium': 'border-yellow-400',
    'High': 'border-orange-400',
    'Urgent': 'border-red-400',
  };

  const priorityColor = priorityColors[task.priority] || 'border-gray-400';

  return (
    <GlassContainer className={`p-4 mb-3 border-l-4 ${priorityColor}`}>
      {error && (
        <div className="mb-2 p-2 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      <div className="flex justify-between items-start">
        <div className="flex items-start">
          <input
            type="checkbox"
            checked={localTask.is_completed}
            onChange={handleToggleComplete}
            disabled={isUpdating}
            className="mt-1 mr-2 h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
          />
          <div>
            <h3 className={`text-lg font-medium ${localTask.is_completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {localTask.title}
            </h3>
            {localTask.description && (
              <p className={`mt-1 text-sm ${localTask.is_completed ? 'line-through text-gray-500' : 'text-gray-600'}`}>
                {localTask.description}
              </p>
            )}
            <div className="mt-2 flex flex-wrap gap-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                localTask.is_completed 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {localTask.is_completed ? 'Completed' : 'Pending'}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {localTask.priority}
              </span>
              {localTask.due_date && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Due: {new Date(localTask.due_date).toLocaleDateString()}
                </span>
              )}
              {/* Render tags */}
              {localTask.tag_ids && localTask.tag_ids.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {localTask.tag_ids.map((tagId) => {
                    const tag = tags.find(t => t.id === tagId);
                    return tag ? (
                      <span 
                        key={tagId} 
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ 
                          backgroundColor: tag.color + '20', // Add some transparency
                          border: `1px solid ${tag.color}`
                        }}
                      >
                        {tag.name}
                      </span>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(localTask)}
            className="text-indigo-600 hover:text-indigo-900"
            aria-label="Edit task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className={`${isDeleting ? 'text-gray-400' : 'text-red-600 hover:text-red-900'}`}
            aria-label="Delete task"
          >
            {isDeleting ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 animate-spin" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </GlassContainer>
  );
}