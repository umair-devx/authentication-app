import { Plus, ClipboardList } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-700 p-8">

      <div className="max-w-5xl mx-auto">

        {/* Header */}

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-white">
            📝 My Todo Dashboard
          </h1>

          <p className="text-gray-300 mt-3">
            Stay organized. Stay productive.
          </p>

        </div>

        {/* Add Task */}

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-xl">

          <h2 className="text-white text-2xl font-semibold mb-5">
            Add New Task
          </h2>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Enter your task..."
              className="flex-1 bg-white/20 rounded-xl px-5 py-4 text-white placeholder-gray-300 outline-none"
            />

            <button className="bg-indigo-600 hover:bg-indigo-700 transition px-8 rounded-xl text-white">

              <Plus />

            </button>

          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-white/10 rounded-2xl p-6 text-center backdrop-blur-xl">

            <h3 className="text-gray-300">Total Tasks</h3>

            <h1 className="text-4xl text-white font-bold mt-2">
              15
            </h1>

          </div>

          <div className="bg-green-500/20 rounded-2xl p-6 text-center backdrop-blur-xl">

            <h3 className="text-gray-300">Completed</h3>

            <h1 className="text-4xl text-green-400 font-bold mt-2">
              10
            </h1>

          </div>

          <div className="bg-yellow-500/20 rounded-2xl p-6 text-center backdrop-blur-xl">

            <h3 className="text-gray-300">Pending</h3>

            <h1 className="text-4xl text-yellow-400 font-bold mt-2">
              5
            </h1>

          </div>

        </div>

        {/* Todo List */}

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 mt-10">

          <div className="flex items-center gap-3 mb-6">

            <ClipboardList className="text-white"/>

            <h2 className="text-white text-2xl font-semibold">
              My Tasks
            </h2>

          </div>

          <div className="space-y-4">

            <div className="bg-white/10 rounded-xl p-4 flex justify-between items-center">

              <div>

                <h3 className="text-white font-semibold">
                  Learn React
                </h3>

                <p className="text-green-400 text-sm">
                  Completed
                </p>

              </div>

              <div className="flex gap-3">

                <button className="bg-blue-600 px-4 py-2 rounded-lg text-white">
                  Edit
                </button>

                <button className="bg-red-600 px-4 py-2 rounded-lg text-white">
                  Delete
                </button>

              </div>

            </div>

            <div className="bg-white/10 rounded-xl p-4 flex justify-between items-center">

              <div>

                <h3 className="text-white font-semibold">
                  Learn Firebase
                </h3>

                <p className="text-yellow-400 text-sm">
                  Pending
                </p>

              </div>

              <div className="flex gap-3">

                <button className="bg-blue-600 px-4 py-2 rounded-lg text-white">
                  Edit
                </button>

                <button className="bg-red-600 px-4 py-2 rounded-lg text-white">
                  Delete
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}