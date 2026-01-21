import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Personalinfo from './components/Personalinfo';
import Nopage from './pages/Nopage';
import Signup from './pages/Signup';
import Signin from './pages/Signin';
import Educationandskills from './components/Educationandskills';
import MyResumes from './components/MyResumes';
import EditResume from './components/EditResume';
import Settings from './components/Settings';

function App() {

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/:id/personal-info" element={<Personalinfo />} />
          <Route path="/:id/education&skills" element={<Educationandskills />} />
          <Route path="/:id/my-resumes" element={<MyResumes />} />
          <Route path="/:id/edit-resume" element={<EditResume />} />
          <Route path="/:id/settings" element={<Settings />} />
          <Route path="" element={<Home />} />
          <Route path="*" element={<Nopage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
