"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Loader2, Sparkles, Zap, TrendingUp } from 'lucide-react';

export default function Home() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
        <Loader2 className="w-10 h-10 animate-spin text-primary relative z-10" />
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-purple-500 rounded-full animate-particle-float opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-blue-500 rounded-full animate-particle-float animation-delay-2000 opacity-60"></div>
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-pink-500 rounded-full animate-particle-float animation-delay-4000 opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-cyan-500 rounded-full animate-particle-float opacity-60"></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-indigo-500 rounded-full animate-particle-float animation-delay-2000 opacity-60"></div>
      </div>

      {/* Background Gradient Blobs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob dark:opacity-30"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 dark:opacity-30"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 dark:opacity-30"></div>

      <div className="max-w-6xl mx-auto text-center relative z-10 space-y-16">

        {/* Badge */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/60 backdrop-blur-md px-5 py-2 text-sm font-semibold text-foreground shadow-lg hover:shadow-xl hover:border-primary/50 transition-all hover:scale-105 cursor-default">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">v2.0 with OpenAI GPT-4o Agent</span>
          </div>
        </div>

        {/* Hero Title */}
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-foreground leading-none">
            Research at the <br />
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-shimmer">
                Speed of Thought
              </span>
              <span className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-2xl -z-10"></span>
            </span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-muted-foreground max-w-4xl mx-auto font-light">
            Deploy autonomous AI agents to browse, analyze, and synthesize the web into{' '}
            <span className="text-foreground font-semibold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">executive-grade reports</span>{' '}
            in seconds.
          </p>
        </div>

        {/* CTA Buttons */}
        {!user && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            <button
              onClick={() => signInWithGoogle()}
              className="group relative px-10 py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-lg font-bold rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 ripple-container"
              style={{
                transform: `translate(${(mousePosition.x - window.innerWidth / 2) / 100}px, ${(mousePosition.y - window.innerHeight / 2) / 100}px)`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="relative flex items-center gap-3">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
                </svg>
                Continue with Google
                <Sparkles className="w-5 h-5 animate-pulse" />
              </span>
            </button>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Or press</span>
              <kbd className="pointer-events-none inline-flex h-7 select-none items-center gap-1 rounded-lg border border-border bg-muted px-2 font-mono text-sm font-medium text-foreground shadow-sm">
                J
              </kbd>
              <span>to explore demo</span>
            </div>
          </div>
        )}

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 animate-in fade-in zoom-in duration-1000 delay-300">
          {[
            { icon: Zap, title: 'Lightning Fast', desc: 'Get comprehensive reports in seconds, not hours', color: 'from-yellow-500 to-orange-500' },
            { icon: TrendingUp, title: 'Deep Analysis', desc: 'AI-powered insights from 20+ sources', color: 'from-green-500 to-emerald-500' },
            { icon: Sparkles, title: 'Executive Grade', desc: 'Professional reports ready to present', color: 'from-purple-500 to-pink-500' },
          ].map((feature, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-2xl hover-lift group cursor-default"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Floating Demo Cards */}
        <div className="relative mt-24 h-80 w-full max-w-4xl mx-auto perspective-1000 hidden lg:block animate-in fade-in zoom-in duration-1000 delay-500">
          {/* Card 1 - Left */}
          <div className="absolute left-0 top-10 w-72 p-5 glass-card rounded-2xl -rotate-6 transform hover:rotate-0 hover:z-20 transition-all duration-500 animate-float border-l-4 border-l-blue-500 shadow-xl">
            <div className="h-3 w-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-3"></div>
            <div className="h-2 w-40 bg-muted rounded mb-4"></div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-muted/50 rounded"></div>
              <div className="h-2 w-5/6 bg-muted/50 rounded"></div>
              <div className="h-2 w-4/6 bg-muted/50 rounded"></div>
            </div>
            <div className="mt-5 flex gap-2 items-center">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 animate-pulse"></div>
              <div className="text-xs text-muted-foreground font-medium">Searching web...</div>
            </div>
          </div>

          {/* Card 2 - Center (Hero) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-96 p-8 glass-panel rounded-2xl shadow-2xl z-10 hover:scale-105 transition-all duration-500 border-t-4 border-t-purple-500">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
                AI
              </div>
              <div>
                <div className="h-3 w-28 bg-gradient-to-r from-purple-500 to-pink-500 rounded mb-2"></div>
                <div className="h-2 w-20 bg-muted rounded"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2 w-full bg-foreground/5 rounded"></div>
              <div className="h-2 w-full bg-foreground/5 rounded"></div>
              <div className="h-2 w-3/4 bg-foreground/5 rounded"></div>
            </div>
            <div className="mt-6 pt-5 border-t border-border flex justify-between items-center">
              <div className="text-xs font-mono font-bold text-purple-500">STATUS: COMPLETED</div>
              <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs text-white font-bold shadow-lg">
                REPORT
              </div>
            </div>
          </div>

          {/* Card 3 - Right */}
          <div className="absolute right-0 top-12 w-72 p-5 glass-card rounded-2xl rotate-6 transform hover:rotate-0 hover:z-20 transition-all duration-500 animate-float animation-delay-2000 border-r-4 border-r-pink-500 shadow-xl">
            <div className="flex justify-between mb-4">
              <div className="h-2 w-20 bg-muted rounded"></div>
              <div className="h-3 w-3 bg-gradient-to-br from-pink-500 to-red-500 rounded-full animate-pulse"></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-20 bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg hover:scale-105 transition-transform"></div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
