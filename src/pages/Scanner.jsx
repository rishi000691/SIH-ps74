import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Camera, 
  Upload, 
  Image as ImageIcon, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  Download,
  Share2,
  RotateCcw,
  Loader2
} from 'lucide-react'
import toast from 'react-hot-toast'

const Scanner = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [scanHistory, setScanHistory] = useState([
    {
      id: 1,
      image: '/api/placeholder/150/150',
      crop: 'Rice',
      disease: 'Brown Spot',
      confidence: 85,
      date: '2024-01-15',
      treatment: 'Apply copper fungicide'
    },
    {
      id: 2,
      image: '/api/placeholder/150/150',
      crop: 'Coconut',
      disease: 'Healthy',
      confidence: 92,
      date: '2024-01-14',
      treatment: 'Continue current care'
    }
  ])
  
  const fileInputRef = useRef(null)

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size should be less than 5MB')
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target.result)
        setAnalysisResult(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCameraCapture = () => {
    // In a real app, this would open the camera
    toast.info('Camera feature will be available in the mobile app')
  }

  const analyzeImage = async () => {
    if (!selectedImage) {
      toast.error('Please select an image first')
      return
    }

    setIsAnalyzing(true)
    
    // Simulate AI analysis (replace with actual API call)
    setTimeout(() => {
      const mockResult = {
        crop: 'Rice',
        disease: 'Brown Spot Disease',
        confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
        severity: 'Moderate',
        description: 'Brown spot is a fungal disease that affects rice plants. It appears as small, dark brown spots on leaves.',
        symptoms: [
          'Small brown spots on leaves',
          'Spots may have yellow halos',
          'Leaves may turn yellow and die',
          'Reduced grain quality'
        ],
        treatment: [
          'Apply copper-based fungicide',
          'Improve field drainage',
          'Use resistant varieties',
          'Practice crop rotation'
        ],
        prevention: [
          'Maintain proper field hygiene',
          'Avoid excessive nitrogen fertilization',
          'Ensure good air circulation',
          'Monitor regularly for early signs'
        ],
        urgency: 'medium'
      }
      
      setAnalysisResult(mockResult)
      setIsAnalyzing(false)
      toast.success('Analysis completed!')
    }, 3000)
  }

  const resetScanner = () => {
    setSelectedImage(null)
    setAnalysisResult(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'moderate': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getUrgencyColor = (urgency) => {
    switch (urgency?.toLowerCase()) {
      case 'low': return 'text-green-600'
      case 'medium': return 'text-yellow-600'
      case 'high': return 'text-red-600'
      default: return 'text-gray-600'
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
            Crop Health Scanner
          </h1>
          <p className="text-gray-600 mt-2 ">
            Take a photo of your crop to get instant AI-powered health diagnosis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scanner Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Image Upload Area */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 ">
                Upload Crop Image
              </h3>
              
              {!selectedImage ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors">
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                      <ImageIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-900 ">
                        Upload crop image
                      </p>
                      <p className="text-sm text-gray-600 ">
                        Take a clear photo of your crop leaves or symptoms
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Upload className="w-4 h-4" />
                        <span className="">Choose File</span>
                      </button>
                      <button
                        onClick={handleCameraCapture}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Camera className="w-4 h-4" />
                        <span className="">Take Photo</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={selectedImage}
                      alt="Selected crop"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <button
                      onClick={resetScanner}
                      className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={analyzeImage}
                      disabled={isAnalyzing}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span className="">Analyzing...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span className="">Analyze Image</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Tips */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h4 className="text-lg font-semibold text-blue-900 mb-3 ">
                📸 Photography Tips
              </h4>
              <ul className="space-y-2 text-sm text-blue-800 ">
                <li>• Take photos in good lighting (natural light preferred)</li>
                <li>• Focus on affected areas or symptoms</li>
                <li>• Ensure the image is clear and not blurry</li>
                <li>• Include both healthy and affected parts if possible</li>
                <li>• Take multiple angles for better diagnosis</li>
              </ul>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Analysis Results */}
            {analysisResult && (
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 ">
                    Analysis Results
                  </h3>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Disease Info */}
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 ">
                        {analysisResult.disease}
                      </h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(analysisResult.severity)}`}>
                        {analysisResult.severity} Severity
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 ">
                      {analysisResult.description}
                    </p>
                    <div className="mt-2 flex items-center space-x-2">
                      <span className="text-sm text-gray-500">Confidence:</span>
                      <span className="font-semibold text-green-600">{analysisResult.confidence}%</span>
                    </div>
                  </div>

                  {/* Symptoms */}
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2 ">Symptoms:</h5>
                    <ul className="space-y-1">
                      {analysisResult.symptoms.map((symptom, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <span className="">{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Treatment */}
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2 ">Treatment:</h5>
                    <ul className="space-y-1">
                      {analysisResult.treatment.map((treatment, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="">{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prevention */}
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2 ">Prevention:</h5>
                    <ul className="space-y-1">
                      {analysisResult.prevention.map((prevention, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                          <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="">{prevention}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Urgency */}
                  <div className={`p-3 rounded-lg border-l-4 ${
                    analysisResult.urgency === 'high' ? 'bg-red-50 border-red-400' :
                    analysisResult.urgency === 'medium' ? 'bg-yellow-50 border-yellow-400' :
                    'bg-green-50 border-green-400'
                  }`}>
                    <p className={`text-sm font-medium ${getUrgencyColor(analysisResult.urgency)}`}>
                      {analysisResult.urgency === 'high' ? '🚨 Immediate action required' :
                       analysisResult.urgency === 'medium' ? '⚠️ Action needed within a week' :
                       '✅ Monitor and continue current care'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Scan History */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 ">
                Recent Scans
              </h3>
              
              <div className="space-y-3">
                {scanHistory.map((scan) => (
                  <div key={scan.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <img
                      src={scan.image}
                      alt="Scan result"
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900 ">
                          {scan.crop} - {scan.disease}
                        </h4>
                        <span className="text-xs text-gray-500">{scan.date}</span>
                      </div>
                      <p className="text-sm text-gray-600 ">
                        {scan.treatment}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-gray-500">Confidence:</span>
                        <span className="text-xs font-semibold text-green-600">{scan.confidence}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Scanner
