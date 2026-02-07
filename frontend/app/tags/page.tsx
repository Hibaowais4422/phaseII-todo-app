'use client';

import GlassContainer from '@/components/GlassContainer';
import { getAllTags, createTag } from '@/lib/api';
import { Tag } from '@/lib/api';
import { useState, useEffect } from 'react';

export default function TagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#6366f1');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load tags when component mounts
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const tagsData = await getAllTags();
        setTags(tagsData);
      } catch (err) {
        setError('Failed to load tags');
        console.error('Error fetching tags:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newTagName.trim()) {
      setError('Tag name is required');
      return;
    }

    try {
      const newTag = await createTag({ 
        name: newTagName.trim(), 
        color: newTagColor 
      });
      
      // Add the new tag to the list
      setTags([...tags, newTag]);
      
      // Reset form
      setNewTagName('');
      setNewTagColor('#6366f1');
      setError(null);
    } catch (err) {
      setError('Failed to create tag');
      console.error('Error creating tag:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
        <GlassContainer className="p-6">
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
            <p className="mt-2 text-gray-600">Loading tags...</p>
          </div>
        </GlassContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
      <GlassContainer className="p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Tag Management</h1>
        <p className="text-gray-600">Manage tags for your tasks</p>
      </GlassContainer>

      {error && (
        <GlassContainer className="p-4 mb-6">
          <div className="text-red-500">{error}</div>
        </GlassContainer>
      )}

      <GlassContainer className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Create New Tag</h2>
          <form onSubmit={handleCreateTag} className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-grow">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Tag Name
              </label>
              <input
                type="text"
                id="name"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter tag name"
              />
            </div>
            
            <div>
              <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-1">
                Color
              </label>
              <input
                type="color"
                id="color"
                value={newTagColor}
                onChange={(e) => setNewTagColor(e.target.value)}
                className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
              />
            </div>
            
            <div>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Create Tag
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Existing Tags</h2>
          
          {tags.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No tags created yet. Create your first tag!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {tags.map((tag) => (
                <GlassContainer key={tag.id} className="p-4 flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-3" 
                    style={{ backgroundColor: tag.color }}
                  ></div>
                  <span className="font-medium text-gray-800">{tag.name}</span>
                </GlassContainer>
              ))}
            </div>
          )}
        </div>
      </GlassContainer>
    </div>
  );
}