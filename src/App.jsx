import React, { useState } from "react";
import { Trash2, PlusCircle, Pin } from "lucide-react"; // Using Lucide icons for a premium feel

const App = () => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [tasks, setTasks] = useState([]);

  const submitForm = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // Don't add empty tasks

    setTasks([...tasks, { id: Date.now(), heading: title, list: notes }]);
    setTitle("");
    setNotes("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <section className="flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Side: Input Form */}
        <div className="lg:w-1/3 w-full p-8 flex flex-col justify-center bg-white border-r border-slate-200">
          <div className="max-w-md mx-auto w-full">
            <header className="mb-8">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Quick <span className="text-indigo-600">Notes</span>
              </h1>
              <p className="text-slate-500 mt-2">Capture your thoughts instantly.</p>
            </header>

            <form onSubmit={submitForm} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1 ml-1">Title</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-slate-100 rounded-xl border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
                  placeholder="What's on your mind?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1 ml-1">Details</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-100 rounded-xl border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 transition-all outline-none resize-none"
                  placeholder="Add more details..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold py-4 shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <PlusCircle size={20} />
                Add Note
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Notes Display */}
        <div className="lg:w-2/3 w-full bg-slate-50 p-8 md:p-12 overflow-y-auto">
          {tasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-40">
              <div className="w-24 h-24 bg-slate-200 rounded-full mb-4 flex items-center justify-center">
                <PlusCircle size={40} />
              </div>
              <p className="text-xl font-medium">No notes yet. Start typing!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="group bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1 relative"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Pin size={24} fill="currentColor" />
                  </div>
                  
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>

                  <h3 className="text-xl font-bold text-slate-800 mb-2 mt-2 pr-6">
                    {task.heading}
                  </h3>
                  <p className="text-slate-600 leading-relaxed break-words">
                    {task.list}
                  </p>
                  
                  <div className="mt-6 flex items-center gap-2">
                    <div className="h-1 w-8 bg-indigo-500 rounded-full"></div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                      Task Card
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default App;