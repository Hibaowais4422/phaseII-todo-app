import GlassContainer from '@/components/GlassContainer';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';
import { getAllTasks } from '@/lib/api';
import { Task } from '@/lib/api';

export default async function TasksPage() {
  let tasks: Task[] = [];
  let errorMessage: string | null = null;

  try {
    tasks = await getAllTasks();
  } catch (error) {
    console.error('Error fetching tasks:', error);
    errorMessage = 'Failed to load tasks. Please try again later.';
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
      <GlassContainer className="p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Task List</h1>
        <p className="text-gray-600">Manage your tasks efficiently</p>
      </GlassContainer>

      {errorMessage ? (
        <GlassContainer className="p-6">
          <div className="text-red-500 text-center py-4">{errorMessage}</div>
        </GlassContainer>
      ) : (
        <GlassContainer className="p-6">
          <div className="mb-6">
            <TaskForm 
              onSave={() => window.location.reload()} 
              onCancel={() => window.location.reload()} 
            />
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Tasks</h2>
            
            {tasks.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No tasks found. Create your first task!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={async (id, isCompleted) => {
                      // Optimistic update would happen here in a client component
                      // For now, we'll just reload the page
                      window.location.reload();
                    }}
                    onDelete={async (id) => {
                      // Delete would happen here in a client component
                      // For now, we'll just reload the page
                      window.location.reload();
                    }}
                    onEdit={(task) => {
                      // Edit would happen here in a client component
                      // For now, we'll just reload the page
                      window.location.reload();
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </GlassContainer>
      )}
    </div>
  );
}