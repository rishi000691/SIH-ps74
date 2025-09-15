import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Medal, 
  Award, 
  Star, 
  TrendingUp, 
  Users, 
  Calendar,
  Target,
  Zap,
  Crown,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

const Leaderboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')
  const [selectedCategory, setSelectedCategory] = useState('overall')

  const periods = [
    { value: 'weekly', label: 'This Week' },
    { value: 'monthly', label: 'This Month' },
    { value: 'yearly', label: 'This Year' },
    { value: 'all', label: 'All Time' }
  ]

  const categories = [
    { value: 'overall', label: 'Overall' },
    { value: 'activities', label: 'Most Active' },
    { value: 'points', label: 'Top Points' },
    { value: 'consistency', label: 'Most Consistent' }
  ]

  const leaderboardData = {
    overall: [
      {
        id: 1,
        name: 'Rajan Kumar',
        village: 'Palakkad',
        points: 2450,
        level: 'Expert Farmer',
        activities: 45,
        streak: 28,
        avatar: '/api/placeholder/40/40',
        badge: 'crown',
        rank: 1
      },
      {
        id: 2,
        name: 'Seetha Devi',
        village: 'Thrissur',
        points: 2380,
        level: 'Expert Farmer',
        activities: 42,
        streak: 25,
        avatar: '/api/placeholder/40/40',
        badge: 'gold',
        rank: 2
      },
      {
        id: 3,
        name: 'Mohan Lal',
        village: 'Kozhikode',
        points: 2250,
        level: 'Advanced Farmer',
        activities: 38,
        streak: 22,
        avatar: '/api/placeholder/40/40',
        badge: 'silver',
        rank: 3
      },
      {
        id: 4,
        name: 'Lakshmi Amma',
        village: 'Kannur',
        points: 2100,
        level: 'Advanced Farmer',
        activities: 35,
        streak: 20,
        avatar: '/api/placeholder/40/40',
        badge: 'bronze',
        rank: 4
      },
      {
        id: 5,
        name: 'Abdul Rahman',
        village: 'Malappuram',
        points: 1950,
        level: 'Intermediate Farmer',
        activities: 32,
        streak: 18,
        avatar: '/api/placeholder/40/40',
        badge: 'star',
        rank: 5
      }
    ]
  }

  const currentUser = {
    id: 6,
    name: 'You',
    village: 'Ernakulam',
    points: 1850,
    level: 'Intermediate Farmer',
    activities: 28,
    streak: 15,
    avatar: '/api/placeholder/40/40',
    badge: 'star',
    rank: 8
  }

  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first activity',
      icon: '🎯',
      unlocked: true,
      progress: 100
    },
    {
      id: 2,
      title: 'Consistency King',
      description: 'Maintain a 30-day streak',
      icon: '🔥',
      unlocked: false,
      progress: 50
    },
    {
      id: 3,
      title: 'Activity Master',
      description: 'Complete 100 activities',
      icon: '⭐',
      unlocked: false,
      progress: 28
    },
    {
      id: 4,
      title: 'Point Collector',
      description: 'Earn 5000 points',
      icon: '💎',
      unlocked: false,
      progress: 37
    },
    {
      id: 5,
      title: 'Village Champion',
      description: 'Top farmer in your village',
      icon: '👑',
      unlocked: false,
      progress: 0
    }
  ]

  const getBadgeIcon = (badge) => {
    switch (badge) {
      case 'crown': return <Crown className="w-5 h-5 text-yellow-500" />
      case 'gold': return <Medal className="w-5 h-5 text-yellow-500" />
      case 'silver': return <Medal className="w-5 h-5 text-gray-400" />
      case 'bronze': return <Medal className="w-5 h-5 text-orange-500" />
      default: return <Star className="w-5 h-5 text-blue-500" />
    }
  }

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-400 to-yellow-600'
      case 2: return 'bg-gradient-to-r from-gray-300 to-gray-500'
      case 3: return 'bg-gradient-to-r from-orange-400 to-orange-600'
      default: return 'bg-gray-200'
    }
  }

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
          <h1 className="text-3xl font-bold text-gray-900 ">
            Leaderboard
          </h1>
          <p className="text-gray-600 mt-2 ">
            Compete with fellow farmers and climb the ranks
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white p-6 rounded-xl shadow-lg mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2 ">
                Time Period
              </label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {periods.map(period => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2 ">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 ">
                  Top Farmers
                </h2>
                <p className="text-gray-600 text-sm ">
                  Based on {selectedCategory} performance
                </p>
              </div>
              
              <div className="divide-y divide-gray-200">
                {leaderboardData[selectedCategory]?.map((farmer, index) => (
                  <motion.div
                    key={farmer.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`p-6 flex items-center space-x-4 ${
                      farmer.rank <= 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50' : ''
                    }`}
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                        farmer.rank <= 3 ? getRankColor(farmer.rank) : 'bg-gray-400'
                      }`}>
                        {farmer.rank <= 3 ? (
                          <Trophy className="w-6 h-6" />
                        ) : (
                          <span>{farmer.rank}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-900 ">
                          {farmer.name}
                        </h3>
                        {getBadgeIcon(farmer.badge)}
                      </div>
                      <p className="text-sm text-gray-600 ">
                        {farmer.village} • {farmer.level}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <Zap className="w-4 h-4" />
                          <span>{farmer.points} pts</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Target className="w-4 h-4" />
                          <span>{farmer.activities} activities</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>{farmer.streak} day streak</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Current User Stats */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 ">
                Your Performance
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Current Rank</span>
                  <span className="font-semibold text-gray-900">#{currentUser.rank}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Points</span>
                  <span className="font-semibold text-gray-900">{currentUser.points}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Activities</span>
                  <span className="font-semibold text-gray-900">{currentUser.activities}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Streak</span>
                  <span className="font-semibold text-gray-900">{currentUser.streak} days</span>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 ">Next Level</span>
                    <span className="text-sm font-semibold text-gray-900">Expert Farmer</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '74%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 ">
                    600 more points to level up
                  </p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 ">
                Achievements
              </h3>
              
              <div className="space-y-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-3 rounded-lg border ${
                      achievement.unlocked 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className={`font-medium ${
                          achievement.unlocked ? 'text-green-900' : 'text-gray-900'
                        } `}>
                          {achievement.title}
                        </h4>
                        <p className={`text-sm ${
                          achievement.unlocked ? 'text-green-700' : 'text-gray-600'
                        } `}>
                          {achievement.description}
                        </p>
                        {!achievement.unlocked && (
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-1">
                              <div 
                                className="bg-green-600 h-1 rounded-full" 
                                style={{ width: `${achievement.progress}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              {achievement.progress}% complete
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 ">
                Village Stats
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Total Farmers</span>
                  <span className="font-semibold text-gray-900">1,247</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Active This Week</span>
                  <span className="font-semibold text-gray-900">892</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Avg. Points</span>
                  <span className="font-semibold text-gray-900">1,450</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 ">Top Village</span>
                  <span className="font-semibold text-gray-900">പാലക്കാട്</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
