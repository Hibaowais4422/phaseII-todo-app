// // // // // 'use client';

// // // // // import React, { useState, useEffect } from 'react';

// // // // // const API_URL = 'http://127.0.0.1:8000';

// // // // // export default function App() {
// // // // //   const [tasks, setTasks] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [input, setInput] = useState('');
// // // // //   const [error, setError] = useState<string | null>(null);

// // // // //   const fetchTasks = async () => {
// // // // //     try {
// // // // //       setLoading(true);
// // // // //       setError(null);
// // // // //       const res = await fetch(`${API_URL}/tasks`);
// // // // //       if (!res.ok) throw new Error('Backend error');
// // // // //       const data = await res.json();
// // // // //       setTasks(data);
// // // // //     } catch (err) {
// // // // //       setError("Backend connection failed. Is Uvicorn running?");
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     fetchTasks();
// // // // //   }, []);

// // // // //   const addTask = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
// // // // //     if (!input.trim()) return;
// // // // //     try {
// // // // //       const res = await fetch(`${API_URL}/tasks`, {
// // // // //         method: 'POST',
// // // // //         headers: { 'Content-Type': 'application/json' },
// // // // //         body: JSON.stringify({ content: input, priority: 'Medium' }),
// // // // //       });
// // // // //       if (res.ok) {
// // // // //         setInput('');
// // // // //         fetchTasks();
// // // // //       }
// // // // //     } catch (err) {
// // // // //       setError("Task add nahi ho saka.");
// // // // //     }
// // // // //   };

// // // // //   // Naya Function: Task Delete karne ke liye
// // // // //   const deleteTask = async (id: number) => {
// // // // //     try {
// // // // //       const res = await fetch(`${API_URL}/tasks/${id}`, {
// // // // //         method: 'DELETE',
// // // // //       });
// // // // //       if (res.ok) fetchTasks();
// // // // //     } catch (err) {
// // // // //       setError("Delete nahi ho saka.");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={{
// // // // //       minHeight: '100vh',
// // // // //       backgroundColor: '#0f172a',
// // // // //       color: 'white',
// // // // //       padding: '40px 20px',
// // // // //       display: 'flex',
// // // // //       flexDirection: 'column',
// // // // //       alignItems: 'center',
// // // // //       fontFamily: 'sans-serif'
// // // // //     }}>
// // // // //       {/* Background Glows */}
// // // // //       <div style={{ position: 'fixed', top: '-10%', left: '-10%', width: '40%', height: '40%', backgroundColor: 'rgba(37, 99, 235, 0.2)', filter: 'blur(120px)', borderRadius: '50%', zIndex: 0 }}></div>

// // // // //       <div style={{
// // // // //         position: 'relative',
// // // // //         width: '100%',
// // // // //         maxWidth: '650px',
// // // // //         backgroundColor: 'rgba(255, 255, 255, 0.05)',
// // // // //         backdropFilter: 'blur(20px)',
// // // // //         border: '1px solid rgba(255, 255, 255, 0.1)',
// // // // //         borderRadius: '30px',
// // // // //         padding: '40px',
// // // // //         boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
// // // // //         zIndex: 1
// // // // //       }}>
        
// // // // //         <header style={{ textAlign: 'center', marginBottom: '40px' }}>
// // // // //           <h1 style={{ fontSize: '42px', fontWeight: '900', margin: '0', background: 'linear-gradient(to right, #60a5fa, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-1px' }}>
// // // // //             TASKMASTER
// // // // //           </h1>
// // // // //           <p style={{ color: '#94a3b8', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '10px' }}>
// // // // //             Phase II • Neon DB Cloud
// // // // //           </p>
// // // // //         </header>

// // // // //         {error && (
// // // // //           <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '15px', borderRadius: '15px', color: '#f87171', marginBottom: '20px', fontSize: '14px' }}>
// // // // //             ⚠️ {error}
// // // // //           </div>
// // // // //         )}

// // // // //         <form onSubmit={addTask} style={{ display: 'flex', gap: '10px', marginBottom: '40px' }}>
// // // // //           <input
// // // // //             type="text"
// // // // //             value={input}
// // // // //             onChange={(e) => setInput(e.target.value)}
// // // // //             placeholder="What needs to be done?"
// // // // //             style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '15px', padding: '15px 20px', color: 'white', outline: 'none', fontSize: '16px' }}
// // // // //           />
// // // // //           <button type="submit" style={{ backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '15px', padding: '0 25px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}>
// // // // //             Add
// // // // //           </button>
// // // // //         </form>

// // // // //         <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
// // // // //           <h2 style={{ color: '#64748b', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px' }}>Active Tasks</h2>
          
// // // // //           {loading ? (
// // // // //             <p style={{ textAlign: 'center', color: '#475569' }}>Loading...</p>
// // // // //           ) : tasks.length === 0 ? (
// // // // //             <p style={{ textAlign: 'center', color: '#475569', padding: '20px' }}>No tasks found.</p>
// // // // //           ) : (
// // // // //             tasks.map((task: any) => (
// // // // //               <div key={task.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px' }}>
// // // // //                 <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
// // // // //                   <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
// // // // //                      {task.is_completed && <span style={{fontSize: '10px'}}>✓</span>}
// // // // //                   </div>
// // // // //                   <span style={{ fontSize: '18px', color: task.is_completed ? '#475569' : '#e2e8f0', textDecoration: task.is_completed ? 'line-through' : 'none' }}>
// // // // //                     {task.content}
// // // // //                   </span>
// // // // //                 </div>
                
// // // // //                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
// // // // //                   <span style={{ fontSize: '9px', fontWeight: 'bold', padding: '4px 10px', backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#60a5fa', borderRadius: '10px', border: '1px solid rgba(37, 99, 235, 0.2)' }}>
// // // // //                     {task.priority || 'MEDIUM'}
// // // // //                   </span>
// // // // //                   {/* Delete Button */}
// // // // //                   <button 
// // // // //                     onClick={() => deleteTask(task.id)}
// // // // //                     style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '14px' }}
// // // // //                     title="Delete Task"
// // // // //                   >
// // // // //                     🗑️
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </div>
// // // // //             ))
// // // // //           )}
// // // // //         </div>

// // // // //         <footer style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', color: '#475569', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}>
// // // // //           <div>🟢 DB Connected</div>
// // // // //           <div>GIAIC Phase II</div>
// // // // //         </footer>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // 'use client';

// // // // import React, { useState, useEffect } from 'react';
// // // // import { Trash2, CheckCircle, Circle, Plus, Database, ShieldCheck, Search } from 'lucide-react';

// // // // const API_URL = 'http://127.0.0.1:8000';

// // // // export default function App() {
// // // //   const [tasks, setTasks] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [input, setInput] = useState('');
// // // //   const [error, setError] = useState<string | null>(null);
// // // //   const [searchQuery, setSearchQuery] = useState('');

// // // //   const fetchTasks = async () => {
// // // //     try {
// // // //       setLoading(true);
// // // //       setError(null);
// // // //       const res = await fetch(`${API_URL}/tasks`);
// // // //       if (!res.ok) throw new Error('Backend error');
// // // //       const data = await res.json();
// // // //       setTasks(data);
// // // //     } catch (err) {
// // // //       setError("Backend connection failed. Please check if Uvicorn is running.");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     fetchTasks();
// // // //   }, []);

// // // //   const addTask = async (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     if (!input.trim()) return;
// // // //     try {
// // // //       const res = await fetch(`${API_URL}/tasks`, {
// // // //         method: 'POST',
// // // //         headers: { 'Content-Type': 'application/json' },
// // // //         body: JSON.stringify({ content: input, priority: 'Medium' }),
// // // //       });
// // // //       if (res.ok) {
// // // //         setInput('');
// // // //         fetchTasks();
// // // //       }
// // // //     } catch (err) {
// // // //       setError("Task add nahi ho saka.");
// // // //     }
// // // //   };

// // // //   const toggleTask = async (id: number) => {
// // // //     try {
// // // //       const res = await fetch(`${API_URL}/tasks/${id}`, {
// // // //         method: 'PATCH',
// // // //       });
// // // //       if (res.ok) fetchTasks();
// // // //     } catch (err) {
// // // //       setError("Status update nahi ho saka.");
// // // //     }
// // // //   };

// // // //   const deleteTask = async (id: number) => {
// // // //     try {
// // // //       const res = await fetch(`${API_URL}/tasks/${id}`, {
// // // //         method: 'DELETE',
// // // //       });
// // // //       if (res.ok) {
// // // //         fetchTasks();
// // // //       } else {
// // // //         const errData = await res.json();
// // // //         setError(`Delete failed: ${errData.detail || 'Unknown error'}`);
// // // //       }
// // // //     } catch (err) {
// // // //       setError("Network error: Could not delete task.");
// // // //     }
// // // //   };

// // // //   const filteredTasks = tasks.filter((t: any) => 
// // // //     t.content.toLowerCase().includes(searchQuery.toLowerCase())
// // // //   );

// // // //   return (
// // // //     <div style={{
// // // //       minHeight: '100vh',
// // // //       backgroundColor: '#020617',
// // // //       color: '#f8fafc',
// // // //       padding: '20px',
// // // //       display: 'flex',
// // // //       flexDirection: 'column',
// // // //       alignItems: 'center',
// // // //       fontFamily: '"Inter", sans-serif',
// // // //       backgroundImage: 'radial-gradient(circle at 50% 0%, #1e293b 0%, #020617 100%)'
// // // //     }}>
// // // //       {/* Dynamic Background Glows */}
// // // //       <div style={{ position: 'fixed', top: '10%', left: '15%', width: '300px', height: '300px', background: '#3b82f6', filter: 'blur(150px)', borderRadius: '50%', opacity: 0.15, zIndex: 0 }}></div>
// // // //       <div style={{ position: 'fixed', bottom: '10%', right: '15%', width: '350px', height: '350px', background: '#10b981', filter: 'blur(150px)', borderRadius: '50%', opacity: 0.1, zIndex: 0 }}></div>

// // // //       <div style={{
// // // //         position: 'relative',
// // // //         width: '100%',
// // // //         maxWidth: '800px',
// // // //         marginTop: '40px',
// // // //         zIndex: 1
// // // //       }}>
        
// // // //         {/* Header Section */}
// // // //         <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
// // // //           <div>
// // // //             <h1 style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-1px', margin: 0, background: 'linear-gradient(to right, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
// // // //               TASKMASTER <span style={{fontSize: '14px', color: '#64748b', WebkitTextFillColor: '#64748b', verticalAlign: 'middle'}}>PRO</span>
// // // //             </h1>
// // // //             <p style={{ color: '#64748b', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Phase II • Cloud Persistence</p>
// // // //           </div>
// // // //           <div style={{ display: 'flex', gap: '10px' }}>
// // // //              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
// // // //                 <Database size={14} color="#10b981" /> Neon DB
// // // //              </div>
// // // //              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
// // // //                 <ShieldCheck size={14} color="#3b82f6" /> User Verified
// // // //              </div>
// // // //           </div>
// // // //         </header>

// // // //         {/* Search & Stats Bar */}
// // // //         <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
// // // //            <div style={{ flex: 1, position: 'relative' }}>
// // // //               <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
// // // //               <input 
// // // //                 type="text" 
// // // //                 placeholder="Search tasks..." 
// // // //                 value={searchQuery}
// // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // //                 style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', padding: '12px 12px 12px 45px', borderRadius: '14px', color: 'white', outline: 'none' }}
// // // //               />
// // // //            </div>
// // // //            <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', padding: '0 20px', borderRadius: '14px', display: 'flex', alignItems: 'center', fontWeight: 'bold', fontSize: '14px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
// // // //               {tasks.filter((t:any) => t.is_completed).length}/{tasks.length} Done
// // // //            </div>
// // // //         </div>

// // // //         {error && (
// // // //           <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '15px', borderRadius: '15px', color: '#f87171', marginBottom: '25px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '10px' }}>
// // // //             <span>⚠️</span> {error}
// // // //             <button onClick={fetchTasks} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'underline', fontSize: '11px' }}>Retry</button>
// // // //           </div>
// // // //         )}

// // // //         {/* Glass Input Card */}
// // // //         <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '25px', marginBottom: '40px' }}>
// // // //           <form onSubmit={addTask} style={{ display: 'flex', gap: '12px' }}>
// // // //             <input
// // // //               type="text"
// // // //               value={input}
// // // //               onChange={(e) => setInput(e.target.value)}
// // // //               placeholder="Add a new goal for today..."
// // // //               style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '15px 20px', color: 'white', outline: 'none', fontSize: '16px', transition: '0.2s' }}
// // // //             />
// // // //             <button type="submit" style={{ backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '16px', padding: '0 25px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.3)' }}>
// // // //               <Plus size={20} /> Add Task
// // // //             </button>
// // // //           </form>
// // // //         </div>

// // // //         {/* Task List Container */}
// // // //         <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
// // // //           {loading ? (
// // // //             <div style={{ textAlign: 'center', padding: '60px' }}>
// // // //               <div style={{ width: '30px', height: '30px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: '#3b82f6', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
// // // //               <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
// // // //             </div>
// // // //           ) : filteredTasks.length === 0 ? (
// // // //             <div style={{ textAlign: 'center', padding: '80px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px dashed rgba(255,255,255,0.1)' }}>
// // // //                <p style={{ color: '#475569', fontSize: '14px' }}>No tasks found. Time to be productive!</p>
// // // //             </div>
// // // //           ) : (
// // // //             filteredTasks.map((task: any) => (
// // // //               <div 
// // // //                 key={task.id} 
// // // //                 style={{ 
// // // //                   display: 'flex', 
// // // //                   alignItems: 'center', 
// // // //                   justifyContent: 'space-between', 
// // // //                   padding: '18px 24px', 
// // // //                   backgroundColor: task.is_completed ? 'rgba(255,255,255,0.01)' : 'rgba(255,255,255,0.04)', 
// // // //                   border: '1px solid rgba(255,255,255,0.05)', 
// // // //                   borderRadius: '20px',
// // // //                   transition: '0.3s transform ease',
// // // //                   cursor: 'default'
// // // //                 }}
// // // //                 onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'}
// // // //                 onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
// // // //               >
// // // //                 <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flex: 1 }}>
// // // //                   <button 
// // // //                     onClick={() => toggleTask(task.id)}
// // // //                     style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.is_completed ? '#10b981' : '#475569', padding: 0, display: 'flex' }}
// // // //                   >
// // // //                      {task.is_completed ? <CheckCircle size={24} /> : <Circle size={24} />}
// // // //                   </button>
// // // //                   <span style={{ 
// // // //                     fontSize: '17px', 
// // // //                     fontWeight: '500',
// // // //                     color: task.is_completed ? '#475569' : '#e2e8f0', 
// // // //                     textDecoration: task.is_completed ? 'line-through' : 'none',
// // // //                     transition: '0.3s'
// // // //                   }}>
// // // //                     {task.content}
// // // //                   </span>
// // // //                 </div>
                
// // // //                 <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
// // // //                   <span style={{ 
// // // //                     fontSize: '10px', 
// // // //                     fontWeight: '800', 
// // // //                     padding: '5px 12px', 
// // // //                     backgroundColor: task.is_completed ? 'rgba(255,255,255,0.02)' : 'rgba(59, 130, 246, 0.1)', 
// // // //                     color: task.is_completed ? '#334155' : '#60a5fa', 
// // // //                     borderRadius: '8px', 
// // // //                     textTransform: 'uppercase',
// // // //                     letterSpacing: '1px'
// // // //                   }}>
// // // //                     {task.priority || 'MEDIUM'}
// // // //                   </span>
// // // //                   <button 
// // // //                     onClick={() => deleteTask(task.id)}
// // // //                     style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px', borderRadius: '10px', transition: '0.2s', display: 'flex', alignItems: 'center' }}
// // // //                     onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'}
// // // //                     onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
// // // //                   >
// // // //                     <Trash2 size={16} />
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             ))
// // // //           )}
// // // //         </div>

// // // //         <footer style={{ marginTop: '60px', padding: '30px 0', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', color: '#334155', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
// // // //           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
// // // //              <div style={{ width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px #10b981' }}></div>
// // // //              System Operational
// // // //           </div>
// // // //           <div>GIAIC HACKATHON II • 2024</div>
// // // //         </footer>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }



// // // 'use client';

// // // import React, { useState, useEffect, useCallback } from 'react';
// // // import { Trash2, CheckCircle, Circle, Plus, Search, Tag, AlertCircle, RefreshCw } from 'lucide-react';

// // // interface Task {
// // //   id: number;
// // //   content: string;
// // //   is_completed: boolean;
// // //   priority: string;
// // //   tag: string;
// // // }

// // // export default function Page() {
// // //   const [tasks, setTasks] = useState<Task[]>([]);
// // //   const [newTask, setNewTask] = useState("");
// // //   const [priority, setPriority] = useState("Medium");
// // //   const [loading, setLoading] = useState(false);
// // //   const [fetching, setFetching] = useState(false);
// // //   const [search, setSearch] = useState("");
// // //   const [connError, setConnError] = useState(false);

// // //   const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

// // //   // Force load Tailwind CDN if it's missing in your project
// // //   useEffect(() => {
// // //     const script = document.createElement('script');
// // //     script.src = "https://cdn.tailwindcss.com";
// // //     document.head.appendChild(script);
// // //   }, []);

// // //   const fetchTasks = useCallback(async () => {
// // //     setFetching(true);
// // //     setConnError(false);
// // //     try {
// // //       const res = await fetch(`${API_URL}/tasks`, {
// // //         method: 'GET',
// // //         mode: 'cors',
// // //         headers: { 'Accept': 'application/json' }
// // //       });
// // //       if (!res.ok) throw new Error("Server responded with error");
// // //       const data = await res.json();
// // //       setTasks(Array.isArray(data) ? data : []);
// // //     } catch (err) {
// // //       console.error("Failed to fetch tasks:", err);
// // //       setConnError(true);
// // //     } finally {
// // //       setFetching(false);
// // //     }
// // //   }, [API_URL]);

// // //   useEffect(() => {
// // //     fetchTasks();
// // //   }, [fetchTasks]);

// // //   const addTask = async (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     if (!newTask.trim()) return;

// // //     setLoading(true);
// // //     try {
// // //       const res = await fetch(`${API_URL}/tasks`, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json' },
// // //         body: JSON.stringify({
// // //           content: newTask,
// // //           priority: priority,
// // //           is_completed: false,
// // //           tag: "General"
// // //         }),
// // //       });
// // //       if (res.ok) {
// // //         setNewTask("");
// // //         fetchTasks();
// // //       } else {
// // //         throw new Error("Add failed");
// // //       }
// // //     } catch (err) {
// // //       console.error("Error adding task", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const deleteTask = async (id: number) => {
// // //     try {
// // //       const res = await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
// // //       if (res.ok) {
// // //         setTasks(prev => prev.filter(t => t.id !== id));
// // //       }
// // //     } catch (err) {
// // //       console.error("Delete failed", err);
// // //     }
// // //   };

// // //   const toggleComplete = async (task: Task) => {
// // //     try {
// // //       const res = await fetch(`${API_URL}/tasks/${task.id}`, {
// // //         method: 'PATCH',
// // //       });
// // //       if (res.ok) fetchTasks();
// // //     } catch (err) {
// // //       console.error("Toggle failed", err);
// // //     }
// // //   };

// // //   const filteredTasks = tasks.filter(t => 
// // //     t.content.toLowerCase().includes(search.toLowerCase())
// // //   );

// // //   return (
// // //     <div className="min-h-screen bg-[#0f172a] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-4 md:p-8 font-sans text-slate-200">
// // //       {/* Heavy-duty CSS override to fix the issue in the screenshot */}
// // //       <style jsx global>{`
// // //         body { margin: 0; padding: 0; background-color: #0f172a !important; color: #f8fafc !important; overflow-x: hidden; }
// // //         h1, h2, h3, p, span, input, select, button { color: inherit; }
// // //         .glass-card {
// // //           background: rgba(255, 255, 255, 0.05) !important;
// // //           backdrop-filter: blur(12px) !important;
// // //           border: 1px solid rgba(255, 255, 255, 0.1) !important;
// // //           border-radius: 1rem;
// // //         }
// // //         .text-indigo-400 { color: #818cf8 !important; }
// // //         .text-slate-400 { color: #94a3b8 !important; }
// // //         .bg-indigo-600 { background-color: #4f46e5 !important; }
// // //       `}</style>

// // //       {/* Background Decor */}
// // //       <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
// // //         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/20 blur-[120px] rounded-full"></div>
// // //         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 blur-[120px] rounded-full"></div>
// // //       </div>

// // //       <div className="max-w-4xl mx-auto relative z-10">
// // //         {/* Header */}
// // //         <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 py-4">
// // //           <div>
// // //             <h1 className="text-4xl font-extrabold text-white">
// // //               TaskMaster <span className="text-indigo-400">Pro</span>
// // //             </h1>
// // //             <p className="text-slate-400 mt-1">GIAIC Phase II • Neon Database Status: {connError ? '🔴 Offline' : '🟢 Active'}</p>
// // //           </div>
          
// // //           <div className="flex items-center gap-3">
// // //             <button 
// // //               onClick={() => fetchTasks()} 
// // //               className="p-3 bg-slate-800/60 rounded-xl hover:bg-slate-700 transition-all text-indigo-400 border border-white/5"
// // //             >
// // //               <RefreshCw className={`w-5 h-5 ${fetching ? 'animate-spin' : ''}`} />
// // //             </button>
// // //             <div className="relative">
// // //               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
// // //               <input 
// // //                 type="text" 
// // //                 placeholder="Search tasks..." 
// // //                 value={search}
// // //                 onChange={(e) => setSearch(e.target.value)}
// // //                 className="bg-slate-800/60 border border-slate-700 rounded-xl py-2 pl-10 pr-4 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-white"
// // //               />
// // //             </div>
// // //           </div>
// // //         </header>

// // //         {/* Connection Error Message */}
// // //         {connError && (
// // //           <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400">
// // //             <AlertCircle className="w-5 h-5 flex-shrink-0" />
// // //             <p className="text-sm">Backend connection failed. Please check if Uvicorn is running on {API_URL}</p>
// // //           </div>
// // //         )}

// // //         {/* Add Task Form */}
// // //         <div className="glass-card p-6 mb-8 shadow-2xl">
// // //           <form onSubmit={addTask} className="flex flex-col md:flex-row gap-4">
// // //             <input 
// // //               type="text" 
// // //               value={newTask}
// // //               onChange={(e) => setNewTask(e.target.value)}
// // //               placeholder="Aaj kya karna hai?"
// // //               className="flex-1 bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-all text-white placeholder:text-slate-500"
// // //             />
// // //             <div className="flex gap-2">
// // //               <select 
// // //                 value={priority}
// // //                 onChange={(e) => setPriority(e.target.value)}
// // //                 className="bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none text-slate-300 cursor-pointer min-w-[120px]"
// // //               >
// // //                 <option value="High">🔥 High</option>
// // //                 <option value="Medium">⚡ Medium</option>
// // //                 <option value="Low">🧊 Low</option>
// // //               </select>
// // //               <button 
// // //                 disabled={loading || fetching}
// // //                 className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap"
// // //               >
// // //                 {loading ? "..." : <><Plus className="w-5 h-5" /> Add Task</>}
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </div>

// // //         {/* Task List */}
// // //         <div className="grid gap-4">
// // //           {filteredTasks.length === 0 && !fetching ? (
// // //             <div className="text-center py-20 bg-white/5 rounded-2xl border border-dashed border-white/10">
// // //               <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
// // //               <p className="text-slate-500">Koi task nahi mila.</p>
// // //             </div>
// // //           ) : (
// // //             filteredTasks.map((task) => (
// // //               <div 
// // //                 key={task.id}
// // //                 className="group glass-card p-5 flex items-center justify-between transition-all hover:bg-white/10"
// // //               >
// // //                 <div className="flex items-center gap-4">
// // //                   <button 
// // //                     onClick={() => toggleComplete(task)}
// // //                     className="p-1 hover:bg-white/10 rounded-full transition-all"
// // //                   >
// // //                     {task.is_completed ? (
// // //                       <CheckCircle className="w-6 h-6 text-emerald-500" />
// // //                     ) : (
// // //                       <Circle className="w-6 h-6 text-slate-500" />
// // //                     )}
// // //                   </button>
// // //                   <div>
// // //                     <h3 className={`text-lg font-medium leading-tight ${task.is_completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
// // //                       {task.content}
// // //                     </h3>
// // //                     <div className="flex gap-2 mt-2">
// // //                       <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${
// // //                         task.priority === 'High' ? 'bg-red-500/20 text-red-400 border border-red-500/20' : 
// // //                         task.priority === 'Medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/20' : 
// // //                         'bg-blue-500/20 text-blue-400 border border-blue-500/20'
// // //                       }`}>
// // //                         {task.priority}
// // //                       </span>
// // //                       <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-400 flex items-center gap-1">
// // //                         <Tag className="w-2 h-2" /> {task.tag || "General"}
// // //                       </span>
// // //                     </div>
// // //                   </div>
// // //                 </div>

// // //                 <button 
// // //                   onClick={() => deleteTask(task.id)}
// // //                   className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
// // //                 >
// // //                   <Trash2 className="w-5 h-5" />
// // //                 </button>
// // //               </div>
// // //             ))
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // 'use client';

// // import React, { useState, useEffect, useCallback } from 'react';
// // import { Trash2, CheckCircle, Circle, Plus, User, Lock, RefreshCw } from 'lucide-react';

// // export default function App() {
// //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// //   const [showRegister, setShowRegister] = useState(false);
// //   const [authData, setAuthData] = useState({ username: '', password: '' });
// //   const [userId, setUserId] = useState<number | null>(null);
// //   const [tasks, setTasks] = useState<any[]>([]);
// //   const [newTask, setNewTask] = useState("");
// //   const [priority, setPriority] = useState("Medium");
// //   const [loading, setLoading] = useState(false);
// //   const [fetching, setFetching] = useState(false);
// //   const [error, setError] = useState("");

// //   const API_URL = "http://127.0.0.1:8000";

// //   // --- BULLETPROOF CSS INJECTION ---
// //   useEffect(() => {
// //     const styleTag = document.createElement('style');
// //     styleTag.innerHTML = `
// //       :root { --primary: #4f46e5; --bg: #020617; }
// //       body { background-color: var(--bg) !important; color: white !important; margin: 0; font-family: 'Inter', sans-serif; }
      
// //       .glass-card { 
// //         background: rgba(30, 41, 59, 0.4) !important; 
// //         backdrop-filter: blur(12px); 
// //         border: 1px solid rgba(255, 255, 255, 0.1); 
// //         border-radius: 24px; 
// //         box-shadow: 0 20px 50px rgba(0,0,0,0.3);
// //       }

// //       .input-box {
// //         background: rgba(15, 23, 42, 0.9) !important;
// //         border: 1px solid rgba(255, 255, 255, 0.1);
// //         color: white !important;
// //         border-radius: 14px;
// //         padding: 14px 18px;
// //         width: 100%;
// //         outline: none;
// //         transition: border 0.3s;
// //       }
// //       .input-box:focus { border-color: var(--primary); }

// //       .btn-main {
// //         background: var(--primary) !important;
// //         color: white !important;
// //         font-weight: 800;
// //         border-radius: 14px;
// //         padding: 14px 28px;
// //         border: none;
// //         cursor: pointer;
// //         transition: transform 0.2s, box-shadow 0.2s;
// //         text-transform: uppercase;
// //         letter-spacing: 1px;
// //       }
// //       .btn-main:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3); }
// //       .btn-main:active { transform: scale(0.95); }

// //       .task-row {
// //         background: rgba(255, 255, 255, 0.03);
// //         border: 1px solid rgba(255, 255, 255, 0.05);
// //         margin-bottom: 12px;
// //         padding: 18px;
// //         border-radius: 20px;
// //         display: flex;
// //         align-items: center;
// //         justify-content: space-between;
// //         transition: background 0.3s;
// //       }
// //       .task-row:hover { background: rgba(255, 255, 255, 0.07); }
      
// //       .badge {
// //         font-size: 10px; font-weight: 900; padding: 4px 10px; border-radius: 6px; text-transform: uppercase;
// //       }
// //       .high { background: rgba(239, 68, 68, 0.2); color: #f87171; }
// //       .medium { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
// //       .low { background: rgba(16, 185, 129, 0.2); color: #34d399; }
// //     `;
// //     document.head.appendChild(styleTag);
// //   }, []);

// //   // --- LOGIC ---
// //   const handleAuth = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setError(""); setLoading(true);
// //     const endpoint = showRegister ? "/register" : "/token";
// //     try {
// //       const res = await fetch(`${API_URL}${endpoint}`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ username: authData.username, hashed_password: authData.password }),
// //       });
// //       const data = await res.json();
// //       if (res.ok) {
// //         if (showRegister) { alert("Registration Successful!"); setShowRegister(false); }
// //         else { localStorage.setItem("user_id", data.user_id); setUserId(data.user_id); setIsLoggedIn(true); }
// //       } else { setError(data.detail || "Error occurred"); }
// //     } catch (err) { setError("Backend Connection Failed!"); }
// //     finally { setLoading(false); }
// //   };

// //   const fetchTasks = useCallback(async () => {
// //     if (!userId) return;
// //     setFetching(true);
// //     try {
// //       const res = await fetch(`${API_URL}/tasks?user_id=${userId}`);
// //       if (res.ok) setTasks(await res.json());
// //     } finally { setFetching(false); }
// //   }, [userId]);

// //   useEffect(() => {
// //     const savedId = localStorage.getItem("user_id");
// //     if (savedId) { setUserId(parseInt(savedId)); setIsLoggedIn(true); }
// //   }, []);

// //   useEffect(() => { if (isLoggedIn) fetchTasks(); }, [isLoggedIn, fetchTasks]);

// //   const addTask = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!newTask.trim() || !userId) return;
// //     setLoading(true);
// //     await fetch(`${API_URL}/tasks`, {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ content: newTask, priority, user_id: userId }),
// //     });
// //     setNewTask(""); fetchTasks(); setLoading(false);
// //   };

// //   const deleteTask = async (id: number) => {
// //     await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
// //     setTasks(prev => prev.filter(t => t.id !== id));
// //   };

// //   const toggleComplete = async (id: number) => {
// //     await fetch(`${API_URL}/tasks/${id}`, { method: 'PATCH' });
// //     fetchTasks();
// //   };

// //   if (!isLoggedIn) {
// //     return (
// //       <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
// //         <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
// //           <div style={{ textAlign: 'center', marginBottom: '30px' }}>
// //             <h1 style={{ fontSize: '32px', margin: '0', fontWeight: '900' }}>TaskMaster</h1>
// //             <p style={{ color: '#94a3b8' }}>{showRegister ? "Create Account" : "Sign In to continue"}</p>
// //           </div>
// //           <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
// //             <input className="input-box" placeholder="Username" value={authData.username} onChange={e => setAuthData({...authData, username: e.target.value})} required />
// //             <input className="input-box" type="password" placeholder="Password" value={authData.password} onChange={e => setAuthData({...authData, password: e.target.value})} required />
// //             {error && <div style={{ color: '#f87171', fontSize: '12px', fontWeight: 'bold' }}>{error}</div>}
// //             <button className="btn-main" type="submit">{loading ? "..." : (showRegister ? "Register" : "Login")}</button>
// //           </form>
// //           <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#64748b' }}>
// //             <button onClick={() => setShowRegister(!showRegister)} style={{ background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontWeight: 'bold' }}>
// //               {showRegister ? "Already have an account? Login" : "Don't have an account? Create one"}
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
// //       <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
// //         <h1 style={{ fontSize: '36px', fontWeight: '900', letterSpacing: '-1px' }}>Workspace</h1>
// //         <button onClick={() => { localStorage.clear(); setIsLoggedIn(false); }} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', padding: '8px 16px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
// //       </header>

// //       <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
// //         <form onSubmit={addTask} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
// //           <input className="input-box" style={{ flex: 1, minWidth: '200px' }} placeholder="What needs to be done?" value={newTask} onChange={e => setNewTask(e.target.value)} />
// //           <select className="input-box" style={{ width: 'auto' }} value={priority} onChange={e => setPriority(e.target.value)}>
// //             <option value="High">High</option>
// //             <option value="Medium">Medium</option>
// //             <option value="Low">Low</option>
// //           </select>
// //           <button className="btn-main" type="submit">Add Task</button>
// //         </form>
// //       </div>

// //       <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
// //         {fetching && <RefreshCw style={{ margin: '20px auto', animation: 'spin 1s linear infinite' }} />}
// //         {tasks.map(task => (
// //           <div key={task.id} className="task-row">
// //             <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
// //               <button onClick={() => toggleComplete(task.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
// //                 {task.is_completed ? <CheckCircle color="#10b981" /> : <Circle color="#475569" />}
// //               </button>
// //               <div>
// //                 <div style={{ fontSize: '18px', fontWeight: '600', textDecoration: task.is_completed ? 'line-through' : 'none', color: task.is_completed ? '#64748b' : 'white' }}>{task.content}</div>
// //                 <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
// //               </div>
// //             </div>
// //             <button onClick={() => deleteTask(task.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569' }}><Trash2 size={20} /></button>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// 'use client';

// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import { Trash2, CheckCircle, Circle, Plus, User, Lock, RefreshCw } from 'lucide-react';

// export default function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);
//   const [authData, setAuthData] = useState({ username: '', password: '' });
//   const [userId, setUserId] = useState<number | null>(null);
//   const [tasks, setTasks] = useState<any[]>([]);
//   const [newTask, setNewTask] = useState("");
//   const [priority, setPriority] = useState("Medium");
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(false);
//   const [error, setError] = useState("");

//   const API_URL = "http://127.0.0.1:8000";

//   // --- PERFORMANCE OPTIMIZED CSS ---
//   useEffect(() => {
//     const styleTag = document.createElement('style');
//     styleTag.innerHTML = `
//       :root { --primary: #4f46e5; --bg: #020617; }
//       body { 
//         background-color: var(--bg) !important; 
//         color: white !important; 
//         margin: 0; 
//         font-family: 'Inter', sans-serif;
//         -webkit-font-smoothing: antialiased;
//         scroll-behavior: smooth;
//       }
      
//       .glass-card { 
//         background: rgba(30, 41, 59, 0.4) !important; 
//         backdrop-filter: blur(12px); 
//         -webkit-backdrop-filter: blur(12px);
//         border: 1px solid rgba(255, 255, 255, 0.1); 
//         border-radius: 24px; 
//         box-shadow: 0 20px 50px rgba(0,0,0,0.3);
//         transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//       }

//       .input-box {
//         background: rgba(15, 23, 42, 0.9) !important;
//         border: 1px solid rgba(255, 255, 255, 0.1);
//         color: white !important;
//         border-radius: 14px;
//         padding: 14px 18px;
//         width: 100%;
//         outline: none;
//         transition: all 0.2s ease;
//       }
//       .input-box:focus { border-color: var(--primary); box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2); }

//       .btn-main {
//         background: var(--primary) !important;
//         color: white !important;
//         font-weight: 800;
//         border-radius: 14px;
//         padding: 14px 28px;
//         border: none;
//         cursor: pointer;
//         transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
//         text-transform: uppercase;
//         letter-spacing: 1px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 8px;
//       }
//       .btn-main:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3); opacity: 0.9; }
//       .btn-main:active { transform: scale(0.98); }
//       .btn-main:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

//       .task-row {
//         background: rgba(255, 255, 255, 0.03);
//         border: 1px solid rgba(255, 255, 255, 0.05);
//         margin-bottom: 12px;
//         padding: 16px 20px;
//         border-radius: 20px;
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         transition: all 0.2s ease;
//         animation: fadeIn 0.3s ease-out;
//       }
//       @keyframes fadeIn {
//         from { opacity: 0; transform: translateY(10px); }
//         to { opacity: 1; transform: translateY(0); }
//       }
//       .task-row:hover { background: rgba(255, 255, 255, 0.07); transform: scale(1.01); }
      
//       .badge {
//         font-size: 10px; font-weight: 900; padding: 4px 10px; border-radius: 6px; text-transform: uppercase;
//       }
//       .high { background: rgba(239, 68, 68, 0.2); color: #f87171; }
//       .medium { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
//       .low { background: rgba(16, 185, 129, 0.2); color: #34d399; }

//       @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
//       .spinner { animation: spin 1s linear infinite; }
//     `;
//     document.head.appendChild(styleTag);
//   }, []);

//   // --- OPTIMIZED LOGIC (Optimistic UI Updates) ---
//   const handleAuth = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(""); setLoading(true);
//     const endpoint = showRegister ? "/register" : "/token";
//     try {
//       const res = await fetch(`${API_URL}${endpoint}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username: authData.username, hashed_password: authData.password }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         if (showRegister) { alert("Registration Successful!"); setShowRegister(false); }
//         else { 
//           localStorage.setItem("user_id", data.user_id); 
//           localStorage.setItem("username", authData.username);
//           setUserId(data.user_id); 
//           setIsLoggedIn(true); 
//         }
//       } else { setError(data.detail || "Invalid Credentials"); }
//     } catch (err) { setError("Server is offline. Check backend!"); }
//     finally { setLoading(false); }
//   };

//   const fetchTasks = useCallback(async () => {
//     if (!userId) return;
//     setFetching(true);
//     try {
//       const res = await fetch(`${API_URL}/tasks?user_id=${userId}`);
//       if (res.ok) {
//         const data = await res.json();
//         setTasks(data);
//       }
//     } catch (err) {
//       console.error("Fetch failed");
//     } finally { setFetching(false); }
//   }, [userId]);

//   useEffect(() => {
//     const savedId = localStorage.getItem("user_id");
//     const savedName = localStorage.getItem("username");
//     if (savedId) { 
//       setUserId(parseInt(savedId)); 
//       setAuthData(prev => ({ ...prev, username: savedName || "" }));
//       setIsLoggedIn(true); 
//     }
//   }, []);

//   useEffect(() => { if (isLoggedIn) fetchTasks(); }, [isLoggedIn, fetchTasks]);

//   const addTask = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!newTask.trim() || !userId) return;
    
//     // Optimistic Update: Temporary local add
//     const tempId = Math.random();
//     const tempTask = { id: tempId, content: newTask, priority, is_completed: false };
//     setTasks(prev => [tempTask, ...prev]);
//     setNewTask("");

//     try {
//       const res = await fetch(`${API_URL}/tasks`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ content: tempTask.content, priority, user_id: userId }),
//       });
//       if (res.ok) fetchTasks(); // Sync with real ID
//     } catch (err) {
//       setTasks(prev => prev.filter(t => t.id !== tempId)); // Rollback on error
//       setError("Failed to save task");
//     }
//   };

//   const deleteTask = async (id: number) => {
//     // Optimistic Delete
//     setTasks(prev => prev.filter(t => t.id !== id));
//     try {
//       await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
//     } catch (err) {
//       fetchTasks(); // Rollback if server fails
//     }
//   };

//   const toggleComplete = async (id: number) => {
//     // Optimistic Toggle
//     setTasks(prev => prev.map(t => t.id === id ? { ...t, is_completed: !t.is_completed } : t));
//     try {
//       const res = await fetch(`${API_URL}/tasks/${id}`, { method: 'PATCH' });
//       if (!res.ok) throw new Error();
//     } catch (err) {
//       fetchTasks(); // Rollback on error
//     }
//   };

//   const logout = () => {
//     localStorage.clear();
//     setIsLoggedIn(false);
//     setUserId(null);
//     setTasks([]);
//   };

//   if (!isLoggedIn) {
//     return (
//       <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
//         <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
//           <div style={{ textAlign: 'center', marginBottom: '30px' }}>
//             <h1 style={{ fontSize: '36px', margin: '0', fontWeight: '900', letterSpacing: '-2px' }}>TaskMaster</h1>
//             <p style={{ color: '#94a3b8', marginTop: '5px' }}>{showRegister ? "Join the elite" : "Welcome back, Chief"}</p>
//           </div>
//           <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//             <div style={{ position: 'relative' }}>
//               <input className="input-box" style={{ paddingLeft: '45px' }} placeholder="Username" value={authData.username} onChange={e => setAuthData({...authData, username: e.target.value})} required />
//               <User size={18} style={{ position: 'absolute', left: '15px', top: '16px', color: '#64748b' }} />
//             </div>
//             <div style={{ position: 'relative' }}>
//               <input className="input-box" style={{ paddingLeft: '45px' }} type="password" placeholder="Password" value={authData.password} onChange={e => setAuthData({...authData, password: e.target.value})} required />
//               <Lock size={18} style={{ position: 'absolute', left: '15px', top: '16px', color: '#64748b' }} />
//             </div>
//             {error && <div style={{ color: '#f87171', fontSize: '12px', fontWeight: 'bold', textAlign: 'center', padding: '10px', background: 'rgba(239,68,68,0.1)', borderRadius: '10px' }}>{error}</div>}
//             <button className="btn-main" type="submit" disabled={loading}>
//               {loading ? <RefreshCw className="spinner" size={18} /> : (showRegister ? "Create Account" : "Sign In")}
//             </button>
//           </form>
//           <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '14px' }}>
//             <button onClick={() => { setError(""); setShowRegister(!showRegister); }} style={{ background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontWeight: 'bold' }}>
//               {showRegister ? "Already a member? Login" : "New here? Register now"}
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div style={{ maxWidth: '850px', margin: '0 auto', padding: '60px 20px' }}>
//       <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
//         <div>
//           <h1 style={{ fontSize: '42px', fontWeight: '900', letterSpacing: '-2px', margin: 0 }}>Workspace</h1>
//           <p style={{ color: '#64748b', margin: '5px 0 0 0' }}>Managing tasks for <span style={{ color: '#818cf8', fontWeight: 'bold' }}>@{authData.username}</span></p>
//         </div>
//         <button onClick={logout} style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.1)', color: '#f87171', padding: '10px 20px', borderRadius: '14px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}>Logout</button>
//       </header>

//       <div className="glass-card" style={{ padding: '30px', marginBottom: '40px' }}>
//         <form onSubmit={addTask} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
//           <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
//             <input className="input-box" style={{ paddingLeft: '45px' }} placeholder="Track a new mission..." value={newTask} onChange={e => setNewTask(e.target.value)} />
//             <Plus size={20} style={{ position: 'absolute', left: '15px', top: '16px', color: '#64748b' }} />
//           </div>
//           <select className="input-box" style={{ width: 'auto', cursor: 'pointer' }} value={priority} onChange={e => setPriority(e.target.value)}>
//             <option value="High">🔴 High</option>
//             <option value="Medium">🟡 Medium</option>
//             <option value="Low">🟢 Low</option>
//           </select>
//           <button className="btn-main" type="submit" disabled={!newTask.trim()}>Add</button>
//         </form>
//       </div>

//       <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 10px 10px 10px' }}>
//           <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Missions ({tasks.length})</span>
//           {fetching && <RefreshCw size={14} className="spinner" style={{ color: '#818cf8' }} />}
//         </div>
        
//         {tasks.length === 0 && !fetching && (
//           <div style={{ textAlign: 'center', padding: '60px', border: '2px dashed rgba(255,255,255,0.05)', borderRadius: '30px', color: '#475569' }}>
//             <p style={{ fontWeight: 'bold' }}>All clear! No tasks found.</p>
//           </div>
//         )}

//         {tasks.map(task => (
//           <div key={task.id} className="task-row">
//             <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
//               <button onClick={() => toggleComplete(task.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
//                 {task.is_completed ? <CheckCircle size={24} color="#10b981" fill="rgba(16,185,129,0.1)" /> : <Circle size={24} color="#475569" />}
//               </button>
//               <div>
//                 <div style={{ fontSize: '18px', fontWeight: '700', textDecoration: task.is_completed ? 'line-through' : 'none', color: task.is_completed ? '#475569' : 'white', transition: 'all 0.3s' }}>{task.content}</div>
//                 <span className={`badge ${task.priority.toLowerCase()}`} style={{ marginTop: '4px', display: 'inline-block' }}>{task.priority}</span>
//               </div>
//             </div>
//             <button onClick={() => deleteTask(task.id)} style={{ background: 'rgba(239,68,68,0)', border: 'none', cursor: 'pointer', color: '#475569', padding: '8px', borderRadius: '10px', transition: 'all 0.2s' }} onMouseEnter={e => {e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}} onMouseLeave={e => {e.currentTarget.style.color = '#475569'; e.currentTarget.style.background = 'transparent'}}>
//               <Trash2 size={20} />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Trash2, CheckCircle, Circle, Plus, User, Lock, RefreshCw, AlertCircle } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [authData, setAuthData] = useState({ username: '', password: '' });
  const [userId, setUserId] = useState<number | null>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://127.0.0.1:8000";

  // Function to clear session if ID is invalid or user logs out
  const handleLogout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("username");
    setUserId(null);
    setIsLoggedIn(false);
    setTasks([]);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = showRegister ? "/register" : "/token";
    
    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          username: authData.username, 
          hashed_password: authData.password 
        })
      });

      const data = await res.json();

      if (res.ok) {
        if (showRegister) {
          alert("Registration Successful! Now Login with your new account.");
          setShowRegister(false);
        } else {
          // Store the FRESH user_id from the database
          localStorage.setItem("user_id", data.user_id);
          localStorage.setItem("username", data.username);
          setUserId(data.user_id);
          setIsLoggedIn(true);
        }
      } else {
        setError(data.detail || "Error during authentication");
      }
    } catch (err: any) {
      setError("Server Offline! Please ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = useCallback(async () => {
    if (!userId) return;
    setFetching(true);
    try {
      const res = await fetch(`${API_URL}/tasks?user_id=${userId}`);
      if (res.ok) {
        setTasks(await res.json());
      } else if (res.status === 404) {
        // If user ID doesn't exist in DB anymore, force logout
        handleLogout();
      }
    } catch (err) {
      console.error("Fetch failed");
    } finally { setFetching(false); }
  }, [userId]);

  useEffect(() => {
    const savedId = localStorage.getItem("user_id");
    if (savedId) { 
      setUserId(parseInt(savedId)); 
      setIsLoggedIn(true); 
    }
  }, []);

  useEffect(() => { if (isLoggedIn) fetchTasks(); }, [isLoggedIn, fetchTasks]);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || !userId) return;
    
    setError("");
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          content: newTask, 
          priority, 
          user_id: userId 
        }),
      });
      
      if (res.ok) {
        setNewTask(""); 
        fetchTasks(); 
      } else {
        const errData = await res.json();
        setError(errData.detail || "Failed to add task");
        if (res.status === 404) {
            alert("Session invalid. Please Register/Login again.");
            handleLogout();
        }
      }
    } catch (e) {
      setError("Connection error to backend");
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020617', padding: '20px' }}>
        <div style={{ background: '#1e293b', padding: '40px', borderRadius: '24px', width: '100%', maxWidth: '400px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '10px', fontFamily: 'sans-serif' }}>TaskMaster</h1>
          <p style={{ color: '#94a3b8', textAlign: 'center', marginBottom: '30px' }}>{showRegister ? "Join us today" : "Sign in to continue"}</p>
          
          <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input style={{ background: '#0f172a', border: '1px solid #334155', color: 'white', padding: '12px', borderRadius: '10px' }} placeholder="Username" value={authData.username} onChange={e => setAuthData({...authData, username: e.target.value})} required />
            <input style={{ background: '#0f172a', border: '1px solid #334155', color: 'white', padding: '12px', borderRadius: '10px' }} type="password" placeholder="Password" value={authData.password} onChange={e => setAuthData({...authData, password: e.target.value})} required />
            
            {error && <div style={{ color: '#f87171', fontSize: '14px', textAlign: 'center' }}>{error}</div>}

            <button style={{ background: '#4f46e5', color: 'white', padding: '12px', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }} type="submit" disabled={loading}>
              {loading ? "Please wait..." : (showRegister ? "Create Account" : "Login")}
            </button>
          </form>

          <button onClick={() => { setError(""); setShowRegister(!showRegister); }} style={{ width: '100%', background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', marginTop: '20px' }}>
            {showRegister ? "Already have an account? Login" : "Need an account? Register now"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#020617', color: 'white', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold' }}>My Tasks</h2>
          <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #f87171', color: '#f87171', padding: '5px 15px', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
        </div>

        <div style={{ background: '#1e293b', padding: '20px', borderRadius: '15px', marginBottom: '30px' }}>
          <form onSubmit={addTask} style={{ display: 'flex', gap: '10px' }}>
            <input style={{ flex: 1, background: '#0f172a', border: '1px solid #334155', color: 'white', padding: '10px', borderRadius: '8px' }} placeholder="What needs to be done?" value={newTask} onChange={e => setNewTask(e.target.value)} />
            <button style={{ background: '#4f46e5', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer' }} type="submit">Add</button>
          </form>
          {error && <p style={{ color: '#f87171', fontSize: '12px', marginTop: '10px' }}>{error}</p>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {fetching ? <p style={{ textAlign: 'center' }}>Loading tasks...</p> : tasks.map(task => (
            <div key={task.id} style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Circle size={20} color="#4f46e5" />
                <span>{task.content}</span>
              </div>
              <Trash2 size={18} color="#ef4444" style={{ cursor: 'pointer' }} onClick={async () => {
                await fetch(`${API_URL}/tasks/${task.id}`, { method: 'DELETE' });
                fetchTasks();
              }} />
            </div>
          ))}
          {!fetching && tasks.length === 0 && <p style={{ textAlign: 'center', color: '#64748b' }}>No tasks found.</p>}
        </div>
      </div>
    </div>
  );
}