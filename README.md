# Krishi Sakhi - AI-Powered Personal Farming Assistant

Krishi Sakhi is a comprehensive mobile-first AI-powered personal assistant designed specifically for Kerala's smallholder farmers. It provides personalized farming advice, activity tracking, and gamification features in Malayalam.

## 🌾 Features

### Core Features
- **Farmer Profiling**: Complete farm and farmer information management
- **Conversational Bot**: Voice and text chat in Malayalam
- **Activity Tracking**: Daily farm activity logging with points system
- **Personalized Advisory**: Context-aware farming tips based on weather, soil, and crops
- **Reminders & Alerts**: Smart notifications for farming tasks and government schemes
- **Knowledge Engine**: Comprehensive crop calendars, pest libraries, and best practices

### Fun Features (Innovation Edge)
- **Gamification**: Points, badges, and village-level leaderboards
- **Interactive Crop Health Scanner**: AI-powered disease detection from photos
- **Voice Support**: Full Malayalam voice recognition and text-to-speech

## 🚀 Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **Axios** for API calls
- **React Hook Form** for form management
- **React Hot Toast** for notifications

### Backend
- **Python FastAPI** for API development
- **SQLite** for database (easily upgradeable to PostgreSQL)
- **JWT** for authentication
- **bcrypt** for password hashing
- **Pydantic** for data validation

### AI/ML (Planned)
- **TensorFlow/PyTorch** for crop disease detection
- **HuggingFace Transformers** for Malayalam NLP
- **OpenCV** for image processing
- **Whisper** for speech-to-text
- **gTTS/Coqui** for text-to-speech

## 📱 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Git

### Frontend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd krishi-sakhi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the backend server**
   ```bash
   python main.py
   ```

   The API will be available at `http://localhost:8000`

### Database Setup

The SQLite database will be automatically created when you first run the backend. The database includes tables for:
- Users (farmer profiles)
- Activities (farming activities)
- Chat history
- Crop scans

## 🎯 Usage

### For Farmers

1. **Registration**: Create an account with your farm details
2. **Profile Setup**: Enter crop information, soil type, and irrigation details
3. **Daily Activities**: Log farming activities to earn points
4. **AI Chat**: Ask questions in Malayalam (voice or text)
5. **Crop Scanning**: Take photos of crops for disease diagnosis
6. **Leaderboard**: Compete with fellow farmers in your village

### For Developers

1. **API Documentation**: Visit `http://localhost:8000/docs` for interactive API docs
2. **Database**: SQLite database file will be created in the backend directory
3. **Authentication**: JWT-based authentication system
4. **AI Integration**: Mock AI responses (ready for real AI model integration)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///./krishi_sakhi.db
DEBUG=True
```

### Frontend Configuration

The frontend is configured to proxy API requests to `http://localhost:8000`. You can modify this in `vite.config.js`.

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new farmer
- `POST /api/auth/login` - Login farmer
- `GET /api/auth/verify` - Verify JWT token

### Activities
- `POST /api/activities` - Create new activity
- `GET /api/activities` - Get farmer's activities

### Chat
- `POST /api/chat` - Send message to AI assistant

### Crop Scanning
- `POST /api/crop-scan` - Analyze crop image for diseases

### Dashboard
- `GET /api/dashboard/stats` - Get farmer statistics

## 🌱 Future Enhancements

### Phase 2 Features
- **Real AI Integration**: Connect with actual ML models for crop disease detection
- **Weather API Integration**: Real-time weather data for farming advice
- **Government Scheme Integration**: Automated scheme eligibility checking
- **Market Price Integration**: Real-time crop price information
- **Offline Support**: Work without internet connection

### Phase 3 Features
- **IoT Integration**: Connect with soil sensors and weather stations
- **Drone Integration**: Aerial crop monitoring
- **Blockchain**: Supply chain tracking and certification
- **AR Features**: Augmented reality for crop identification

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Kerala Agricultural University for farming knowledge
- Malayalam language community for linguistic support
- Open source AI/ML community for tools and libraries
- Kerala farmers for their valuable feedback and requirements

## 📞 Support

For support, email support@krishisakhi.com or join our community forum.

---

**Krishi Sakhi** - Empowering Kerala's farmers with AI technology! 🌾🤖

