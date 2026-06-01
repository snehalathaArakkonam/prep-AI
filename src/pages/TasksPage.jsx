import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiCheckCircle, FiEdit2, FiTrash2 } from 'react-icons/fi'
import useStore from '../store/appStore'

const TasksPage = () => {
  const { goals, addTaskToGoal, updateTask, deleteTask } = useStore()
  const [selectedGoal, setSelectedGoal] = useState(goals[0]?.id || '')
  const [taskForm, setTaskForm] = useState({ title: '', duration: 1 })
  const [editingTask, setEditingTask] = useState(null)

  const goal = goals.find((g) => g.id === selectedGoal)
  const tasks = goal?.tasks || []

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedGoal || !taskForm.title) return

    if (editingTask) {
      updateTask(selectedGoal, editingTask.id, { title: taskForm.title, duration: taskForm.duration })
      setEditingTask(null)
    } else {
      addTaskToGoal(selectedGoal, { title: taskForm.title, duration: taskForm.duration, completed: false })
    }

    setTaskForm({ title: '', duration: 1 })
  }

  const handleEdit = (task) => {
    setTaskForm({ title: task.title, duration: task.duration })
    setEditingTask(task)
  }

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Daily Task List</h1>
          <p className="text-slate-600 mt-1">Manage your task sessions with quick checkboxes.</p>
        </div>
        <button
          className="btn-primary flex items-center gap-2"
          onClick={() => setSelectedGoal(goals[0]?.id || '')}
        >
          <FiPlus /> Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div className="card-premium xl:col-span-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Current Task Queue</h2>
              <p className="text-sm text-slate-500">Check off sessions as you complete them.</p>
            </div>
            <select
              className="input-field max-w-sm"
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
            >
              {goals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.subject}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-3xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateTask(selectedGoal, task.id, { completed: !task.completed })}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                        task.completed ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-400 border-slate-300'
                      }`}
                    >
                      <FiCheckCircle />
                    </button>
                    <div>
                      <p className={`font-semibold ${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                        {task.title}
                      </p>
                      <p className="text-sm text-slate-500 mt-1">{task.duration} hour(s)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(task)}
                      className="p-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 transition-colors"
                    >
                      <FiEdit2 className="text-slate-600" />
                    </button>
                    <button
                      onClick={() => deleteTask(selectedGoal, task.id)}
                      className="p-3 rounded-xl bg-white border border-slate-200 hover:border-red-100 transition-colors"
                    >
                      <FiTrash2 className="text-red-600" />
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-600">No tasks added yet for this subject.</p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div className="card-premium">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Add Task</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label-text">Subject</label>
              <select
                className="input-field"
                value={selectedGoal}
                onChange={(e) => setSelectedGoal(e.target.value)}
              >
                {goals.map((goal) => (
                  <option key={goal.id} value={goal.id}>
                    {goal.subject}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-text">Task Title</label>
              <input
                type="text"
                className="input-field"
                placeholder="Review chapter notes"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label-text">Estimated Duration (hours)</label>
              <input
                type="number"
                min="1"
                className="input-field"
                value={taskForm.duration}
                onChange={(e) => setTaskForm({ ...taskForm, duration: parseFloat(e.target.value) })}
                required
              />
            </div>
            <button className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              <FiPlus /> {editingTask ? 'Update Task' : 'Add Task'}
            </button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default TasksPage
