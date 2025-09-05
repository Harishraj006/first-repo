import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

const TodoApp = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTask = () => {
    if (inputValue.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
      };
      setTasks([...tasks, newTask]);
      setInputValue('');
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="min-h-screen p-6 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-black mb-4 title-gradient">
            ✨ My Tasks
          </h1>
          <p className="text-xl text-muted-foreground font-medium">
            Stay organized, stay productive!
          </p>
          {totalCount > 0 && (
            <div className="mt-4 text-lg font-semibold text-primary">
              {completedCount} of {totalCount} completed
            </div>
          )}
        </div>

        {/* Add Task Section */}
        <div className="todo-card mb-8">
          <div className="flex gap-4">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="What needs to be done? ✨"
              className="text-lg py-6 px-6 rounded-xl border-2 border-primary/20 focus:border-primary bg-white/80 backdrop-blur-sm shadow-sm"
            />
            <Button
              onClick={addTask}
              variant="primary"
              size="lg"
              className="px-8 py-6 rounded-xl font-bold text-lg glow-button"
              disabled={!inputValue.trim()}
            >
              <Plus className="w-6 h-6 mr-2" />
              Add Task
            </Button>
          </div>
        </div>

        {/* Tasks List */}
        {tasks.length > 0 && (
          <div className="todo-card">
            <h2 className="text-2xl font-bold mb-6 text-card-foreground">
              Your Tasks
            </h2>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-item flex items-center gap-4 ${task.completed ? 'completed' : ''}`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex-shrink-0 transition-all duration-200 hover:scale-110"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-success" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground hover:text-primary" />
                    )}
                  </button>
                  
                  <span
                    onClick={() => toggleTask(task.id)}
                    className={`flex-1 text-lg cursor-pointer transition-all duration-300 ${
                      task.completed
                        ? 'line-through text-muted-foreground'
                        : 'text-card-foreground hover:text-primary'
                    }`}
                  >
                    {task.text}
                  </span>
                  
                  <Button
                    onClick={() => deleteTask(task.id)}
                    variant="destructive"
                    size="sm"
                    className="flex-shrink-0 glow-button rounded-lg opacity-70 hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {tasks.length === 0 && (
          <div className="todo-card text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-card-foreground mb-2">
              Ready to be productive?
            </h3>
            <p className="text-muted-foreground text-lg">
              Add your first task above to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;