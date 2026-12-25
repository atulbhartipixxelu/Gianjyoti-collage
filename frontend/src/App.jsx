import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Admission from './pages/Admission'
import Academics from './pages/Academics'
import Campus from './pages/Campus'
import Gallery from './pages/Gallery'
import Videos from './pages/Videos'
import Press from './pages/Press'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import Community from './pages/Community'
import Attendance from './pages/Attendance'
import Affiliations from './pages/Affiliations'
import Office from './pages/Office'
import NotFound from './pages/NotFound'
import Legal from './pages/Legal'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:slug" element={<CourseDetail />} />
        <Route path="admission" element={<Admission />} />
        <Route path="academics" element={<Academics />} />
        <Route path="campus" element={<Campus />} />
        <Route path="affiliations" element={<Affiliations />} />
        <Route path="community" element={<Community />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="gallery/videos" element={<Videos />} />
        <Route path="gallery/press" element={<Press />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Legal page="privacy" />} />
        <Route path="terms-and-conditions" element={<Legal page="terms" />} />
        <Route path="office" element={<Office />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
