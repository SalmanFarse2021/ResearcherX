"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { createTask, getUserTasks } from '@/lib/api';
import { Loader2, Search, FileText, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [user]);

  const loadTasks = async () => {
    if (user?.uid) {
      try {
        const data = await getUserTasks(user.uid);
        setTasks(data);
      } catch (error) {
        console.error('Failed to load tasks', error);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !user) return;

    setSubmitting(true);
    try {
      const task = await createTask(prompt, user.uid);
      router.push(`/tasks/${task._id}`);
    } catch (error) {
      console.error('Failed to create task', error);
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          AI Research Agent
        </h1>
        <p className="text-lg leading-8 text-gray-600">
          Autonomous deep web research and report generation.
        </p>
      </div>

      {!user ? (
        <div className="text-center p-10 bg-white rounded-xl shadow-sm border border-gray-100">
          <p className="text-xl">Please sign in to start researching.</p>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="What do you want to research? (e.g., 'Competitors of iPhone 15 Pro')"
              className="w-full p-4 pr-32 text-lg rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              disabled={submitting}
            />
            <button
              type="submit"
              disabled={submitting || !prompt.trim()}
              className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? <Loader2 className="animate-spin" /> : 'Research'}
            </button>
          </form>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Clock className="w-6 h-6" /> Recent Research
            </h2>
            <div className="grid gap-4">
              {tasks.map((task) => (
                <Link key={task._id} href={`/tasks/${task._id}`}>
                  <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-lg text-gray-900 line-clamp-1">{task.prompt}</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(task.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${task.status === 'completed' ? 'bg-green-100 text-green-800' :
                          task.status === 'failed' ? 'bg-red-100 text-red-800' :
                            'bg-blue-100 text-blue-800'
                        }`}>
                        {task.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
              {tasks.length === 0 && (
                <p className="text-gray-500 text-center py-8">No research history yet.</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
