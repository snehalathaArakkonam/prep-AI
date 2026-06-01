import { useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store/appStore'

const SettingsPage = () => {
  const { user, updateUserProfile } = useStore()
  const [formData, setFormData] = useState({
    preferredHours: user.preferredHours,
    breakDuration: user.breakDuration,
    notificationsEnabled: user.notificationsEnabled,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateUserProfile(formData)
    window.alert('Settings saved successfully!')
  }

  return (
    <motion.div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-600 mt-1">Customize your study preferences and notifications.</p>
      </div>

      <motion.div className="card-premium">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label-text">Preferred Daily Study Hours</label>
              <input
                type="number"
                className="input-field"
                value={formData.preferredHours}
                onChange={(e) =>
                  setFormData({ ...formData, preferredHours: parseInt(e.target.value) })
                }
                min="1"
              />
            </div>
            <div>
              <label className="label-text">Break Duration (minutes)</label>
              <input
                type="number"
                className="input-field"
                value={formData.breakDuration}
                onChange={(e) =>
                  setFormData({ ...formData, breakDuration: parseInt(e.target.value) })
                }
                min="3"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div>
              <label className="label-text">Notification Preferences</label>
              <select
                className="input-field"
                value={formData.notificationsEnabled ? 'enabled' : 'disabled'}
                onChange={(e) =>
                  setFormData({ ...formData, notificationsEnabled: e.target.value === 'enabled' })
                }
              >
                <option value="enabled">Enabled</option>
                <option value="disabled">Disabled</option>
              </select>
            </div>
            <div>
              <label className="label-text">Daily Theme</label>
              <select
                className="input-field"
                value={user.theme}
                onChange={(e) => updateUserProfile({ theme: e.target.value })}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-3">Notification Details</h2>
              <p className="text-sm text-slate-600">Receive browser reminders for your sessions and goal deadlines.</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 mb-3">Focus Experience</h2>
              <p className="text-sm text-slate-600">Use Focus Mode for distraction-free Pomodoro sessions.</p>
            </div>
          </div>

          <button type="submit" className="btn-primary py-3 w-full">
            Save Preferences
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default SettingsPage
