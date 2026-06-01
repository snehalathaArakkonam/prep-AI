import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi'
import useStore from '../store/appStore'

const GoalsPage = () => {
  const { goals, addGoal, updateGoal, deleteGoal, subjects } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    subject: '',
    totalHours: '',
    deadline: '',
    difficulty: 'Medium',
    priority: 'Medium',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      updateGoal(editingId, formData)
      setEditingId(null)
    } else {
      addGoal(formData)
    }
    setFormData({
      subject: '',
      totalHours: '',
      deadline: '',
      difficulty: 'Medium',
      priority: 'Medium',
    })
    setShowForm(false)
  }

  const handleEdit = (goal) => {
    setFormData({
      subject: goal.subject,
      totalHours: goal.totalHours,
      deadline: goal.deadline.toISOString().split('T')[0],
      difficulty: goal.difficulty,
      priority: goal.priority,
    })
    setEditingId(goal.id)
    setShowForm(true)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Study Goals</h1>
          <p className="text-slate-600 mt-1">Set and track your learning objectives</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus />
          New Goal
        </motion.button>
      </motion.div>

      {/* Goals Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence>
          {goals.map((goal) => {
            const progress = (goal.completedHours / goal.totalHours) * 100
            const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24))

            return (
              <motion.div
                key={goal.id}
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.9 }}
                className="card-premium"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{goal.subject}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {goal.difficulty} • {goal.priority} Priority
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleEdit(goal)}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <FiEdit className="text-slate-600" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => deleteGoal(goal.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <FiTrash2 className="text-red-600" />
                    </motion.button>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Progress</span>
                    <span className="text-sm font-semibold text-slate-900">
                      {goal.completedHours.toFixed(1)}/{goal.totalHours}h
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Completion</p>
                    <p className="text-2xl font-bold text-slate-900">{Math.round(progress)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Days Left</p>
                    <p className={`text-2xl font-bold ${
                      daysLeft < 7 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {daysLeft}d
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {goals.length === 0 && (
        <motion.div
          variants={itemVariants}
          className="card-premium text-center py-12"
        >
          <p className="text-slate-600 mb-4">No goals yet. Create one to get started!</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowForm(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            <FiPlus />
            Create Your First Goal
          </motion.button>
        </motion.div>
      )}

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  {editingId ? 'Edit Goal' : 'New Goal'}
                </h2>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                  }}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label-text">Subject</label>
                  <select
                    className="input-field"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                  >
                    <option value="">Select a subject</option>
                    {subjects.map((subject) => (
                      <option key={subject.id} value={subject.name}>
                        {subject.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label-text">Total Hours</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.totalHours}
                    onChange={(e) =>
                      setFormData({ ...formData, totalHours: parseFloat(e.target.value) })
                    }
                    placeholder="30"
                    required
                  />
                </div>

                <div>
                  <label className="label-text">Deadline</label>
                  <input
                    type="date"
                    className="input-field"
                    value={formData.deadline}
                    onChange={(e) =>
                      setFormData({ ...formData, deadline: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label-text">Difficulty</label>
                    <select
                      className="input-field"
                      value={formData.difficulty}
                      onChange={(e) =>
                        setFormData({ ...formData, difficulty: e.target.value })
                      }
                    >
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-text">Priority</label>
                    <select
                      className="input-field"
                      value={formData.priority}
                      onChange={(e) =>
                        setFormData({ ...formData, priority: e.target.value })
                      }
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full btn-primary py-3 font-semibold"
                >
                  {editingId ? 'Update Goal' : 'Create Goal'}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default GoalsPage
