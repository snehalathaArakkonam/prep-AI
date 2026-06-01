import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiEdit2, FiTrash2, FiCheckCircle, FiChevronRight, FiBookOpen } from 'react-icons/fi'
import useStore from '../store/appStore'

const SubjectsPage = () => {
  const { subjects, addSubject, updateSubject, deleteSubject } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [editingSubject, setEditingSubject] = useState(null)
  const [formData, setFormData] = useState({ name: '', color: '#6366f1', topics: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingSubject) {
      updateSubject(editingSubject.id, { ...formData, topics: formData.topics.split(',').map((topic) => topic.trim()) })
      setEditingSubject(null)
    } else {
      addSubject({ ...formData, topics: formData.topics.split(',').map((topic) => topic.trim()) })
    }
    setFormData({ name: '', color: '#6366f1', topics: '' })
    setShowForm(false)
  }

  const handleEdit = (subject) => {
    setEditingSubject(subject)
    setFormData({ name: subject.name, color: subject.color, topics: subject.topics.join(', ') })
    setShowForm(true)
  }

  return (
    <motion.div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Subjects Library</h1>
          <p className="text-slate-600 mt-1">Create subjects with topics and subtopics.</p>
        </div>
        <button
          className="btn-primary flex items-center gap-2"
          onClick={() => setShowForm(true)}
        >
          <FiPlus /> Add Subject
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {subjects.map((subject) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-premium"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${subject.color}22` }}>
                  <FiBookOpen className="text-2xl" style={{ color: subject.color }} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{subject.name}</h2>
                  <p className="text-sm text-slate-500">{subject.topics.length} topics</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 transition-colors"
                  onClick={() => handleEdit(subject)}
                >
                  <FiEdit2 className="text-slate-600" />
                </button>
                <button
                  className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-red-100 transition-colors"
                  onClick={() => deleteSubject(subject.id)}
                >
                  <FiTrash2 className="text-red-600" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {subject.topics.map((topic) => (
                <div key={topic} className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <FiChevronRight className="text-slate-400" />
                  <p className="text-slate-700">{topic}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{editingSubject ? 'Edit Subject' : 'New Subject'}</h2>
                  <p className="text-slate-500 text-sm">Add topics separated by commas.</p>
                </div>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingSubject(null)
                  }}
                  className="p-2 rounded-lg hover:bg-slate-100"
                >
                  <FiX />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label-text">Subject Name</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="label-text">Color</label>
                  <input
                    type="color"
                    className="w-full h-12 rounded-2xl border border-slate-200"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label-text">Topics</label>
                  <textarea
                    className="input-field min-h-[120px]"
                    value={formData.topics}
                    onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
                    placeholder="Algebra, Calculus, Geometry"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary py-3 w-full">
                  {editingSubject ? 'Update Subject' : 'Create Subject'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default SubjectsPage
