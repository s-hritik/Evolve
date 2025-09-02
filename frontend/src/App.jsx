import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import InstructorRoute from './components/InstructorRoute';

import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import InteractiveLessonPage from './pages/InteractiveLessonPage';
import Community from './pages/Community';
import CreateCourse from './pages/CreateCourse';
import Progress from './pages/Progress'; 
import Resources from './pages/Resources'; 

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes for all authenticated users */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/courses/:courseId" element={<ProtectedRoute><CourseDetail /></ProtectedRoute>} />
          <Route path="/courses/:courseId/lessons/:lessonId" element={<ProtectedRoute><InteractiveLessonPage /></ProtectedRoute>} />
          <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} /> 
          <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} /> 

          {/* Protected Route for INSTRUCTORS ONLY */}
          <Route path="/create-course" element={<InstructorRoute><CreateCourse /></InstructorRoute>} />

        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;