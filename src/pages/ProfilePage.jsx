import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCamera, FiSave } from 'react-icons/fi'
import useStore from '../store/appStore'

const ProfilePage = () => {
  const { user, updateUserProfile } = useStore()
  const [profileData, setProfileData] = useState({
    name: user.name,
    avatar: user.avatar,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateUserProfile(profileData)
    window.alert('Profile updated successfully')
  }

  return (
    <motion.div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Profile</h1>
        <p className="text-slate-600 mt-1">Update your personal study profile and avatar.</p>
      </div>

      <motion.div className="card-premium">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col items-center justify-center bg-indigo-50 rounded-3xl p-8">
            <img src={profileData.avatar} alt={profileData.name} className="w-28 h-28 rounded-full mb-4" />
            <button
              onClick={() => setProfileData({ ...profileData, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.name.replace(' ', '')}-${Date.now()}` })}
              className="btn-secondary flex items-center gap-2"
            >
              <FiCamera /> Change Avatar
            </button>
          </div>
          <div className="lg:col-span-2 p-6 bg-white rounded-3xl border border-slate-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="label-text">Name</label>
                <input
                  type="text"
                  className="input-field"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="label-text">Avatar URL</label>
                <input
                  type="text"
                  className="input-field"
                  value={profileData.avatar}
                  onChange={(e) => setProfileData({ ...profileData, avatar: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary py-3 w-full flex items-center justify-center gap-2">
                <FiSave /> Save Changes
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProfilePage
