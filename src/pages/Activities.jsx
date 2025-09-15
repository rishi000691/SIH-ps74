import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Calendar, 
  Clock, 
  MapPin, 
  Droplets, 
  Sprout, 
  Scissors,
  Shield,
  Award,
  TrendingUp,
  CheckCircle,
  Edit,
  Trash2
} from 'lucide-react'
import toast from 'react-hot-toast'

const Activities = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'Irrigation',
      description: 'Irrigation - Rice Field',
      date: '2024-01-15',
      time: '06:00',
      location: 'Main Field',
      duration: '2 hours',
      points: 50,
      status: 'completed',
      notes: 'Soil is well moist'
    },
    {
      id: 2,
      type: 'Fertilizer',
      description: 'Organic Fertilizer Application',
      date: '2024-01-14',
      time: '08:00',
      location: 'Vegetable Garden',
      duration: '1.5 hours',
      points: 75,
      status: 'completed',
      notes: 'Used compost fertilizer'
    },
    {
      id: 3,
      type: 'Pest Control',
      description: 'Pest Control',
      date: '2024-01-16',
      time: '07:00',
      location: 'Coconut Trees',
      duration: '3 hours',
      points: 100,
      status: 'pending',
      notes: 'Can use neem oil'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingActivity, setEditingActivity] = useState(null)
  const [formData, setFormData] = useState({
    type: '',
    description: '',
    date: '',
    time: '',
    location: '',
    duration: '',
    notes: ''
  })

  const activityTypes = [
    { value: 'Irrigation', label: 'Irrigation', icon: Droplets, color: 'blue' },
    { value: 'Fertilizer', label: 'Fertilizer', icon: Sprout, color: 'green' },
    { value: 'Pest Control', label: 'Pest Control', icon: Shield, color: 'red' },
    { value: 'Harvesting', label: 'Harvesting', icon: Scissors, color: 'yellow' },
    { value: 'Planting', label: 'Planting', icon: Sprout, color: 'green' },
    { value: 'Pruning', label: 'Pruning', icon: Scissors, color: 'orange' }
  ]

  const getActivityIcon = (type) => {
    const activityType = activityTypes.find(a => a.value === type)
    return activityType ? activityType.icon : Sprout
  }

  const getActivityColor = (type) => {
    const activityType = activityTypes.find(a => a.value === type)
    return activityType ? activityType.color : 'gray'
  }

  const getPointsForActivity = (type) => {
    const pointsMap = {
      'Irrigation': 50,
      'Fertilizer': 75,
      'Pest Control': 100,
      'Harvesting': 150,
      'Planting': 80,
      'Pruning': 60
    }
    return pointsMap[type] || 50
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingActivity) {
      // Update existing activity
      setActivities(activities.map(activity => 
        activity.id === editingActivity.id 
          ? { 
              ...activity, 
              ...formData, 
              points: getPointsForActivity(formData.type),
              status: 'completed'
            }
          : activity
      ))
      toast.success('Activity updated successfully!')
      setEditingActivity(null)
    } else {
      // Add new activity
      const newActivity = {
        id: Date.now(),
        ...formData,
        points: getPointsForActivity(formData.type),
        status: 'completed'
      }
      setActivities([newActivity, ...activities])
      toast.success('Activity logged successfully!')
    }
    
    setShowAddForm(false)
    setFormData({
      type: '',
      description: '',
      date: '',
      time: '',
      location: '',
      duration: '',
      notes: ''
    })
  }

  const handleEdit = (activity) => {
    setEditingActivity(activity)
    setFormData({
      type: activity.type,
      description: activity.description,
      date: activity.date,
      time: activity.time,
      location: activity.location,
      duration: activity.duration,
      notes: activity.notes
    })
    setShowAddForm(true)
  }

  const handleDelete = (id) => {
    setActivities(activities.filter(activity => activity.id !== id))
    toast.success('Activity deleted successfully!')
  }

  const totalPoints = activities.reduce((sum, activity) => sum + activity.points, 0)
  const completedActivities = activities.filter(activity => activity.status === 'completed').length

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Farm Activities
              </h1>
              <p className="text-gray-600 mt-2">
                Track your daily farming activities and earn points
              </p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-4 md:mt-0 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Activity</span>
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 ">Total Activities</p>
                <p className="text-2xl font-bold text-gray-900">{activities.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 ">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{completedActivities}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 ">Total Points</p>
                <p className="text-2xl font-bold text-gray-900">{totalPoints}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Add/Edit Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mb-8 bg-white p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 ">
                {editingActivity ? 'Edit Activity' : 'Add New Activity'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      Activity Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select activity type</option>
                      {activityTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 ">
                    Description *
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    placeholder="Activity description in Malayalam"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent "
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      Time *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      placeholder="e.g., 2 hours"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Field location"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 ">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Additional notes about the activity"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false)
                      setEditingActivity(null)
                      setFormData({
                        type: '',
                        description: '',
                        date: '',
                        time: '',
                        location: '',
                        duration: '',
                        notes: ''
                      })
                    }}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    {editingActivity ? 'Update' : 'Add'} Activity
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Activities List */}
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = getActivityIcon(activity.type)
            const color = getActivityColor(activity.type)
            
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 text-${color}-600`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 ">
                          {activity.description}
                        </h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          activity.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {activity.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(activity.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{activity.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{activity.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Award className="w-4 h-4" />
                          <span>{activity.points} points</span>
                        </div>
                      </div>
                      
                      {activity.notes && (
                        <p className="mt-3 text-sm text-gray-600 ">
                          {activity.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(activity)}
                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(activity.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {activities.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2 ">
              No activities yet
            </h3>
            <p className="text-gray-600 mb-6 ">
              Start logging your farming activities to track your progress
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors "
            >
              Add Your First Activity
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Activities
