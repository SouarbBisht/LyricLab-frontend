import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from './components/Navbar'
import MiddleSection from './components/MiddleSection'
import LovedBy from './components/LovedBy'
import Footer from './components/Footer'
import Login from './components/Login'
import Signup from "./components/SignUp";
import Editor from './pages/Editor'
import Join from './pages/Join'
import CreateSong from "./pages/CreateSong";
import LyricsEditor from "./components/LyricsEditor";
import OwnSongs from "./pages/OwnSongs";
import MusicLibrary from "./pages/MusicLibrary";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Home Page */}
        <Route path="/" element={
          <>
            <MiddleSection />
            <LovedBy />
            <Footer />
           
           
           
            
          </>
        } />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />
        {/*Signup Page */}
        <Route path="/SignUp" element={<Signup />} />

        <Route path="/editor" element={<Editor />} />

        <Route path="/join" element={<Join />} />
        <Route path="/postSongs" element={<OwnSongs />} />
        <Route path="/MusicLibrary" element={<MusicLibrary />} />
        

        <Route
        path="/create-song"
        element={<CreateSong />}
      />


      </Routes>

    </BrowserRouter>
  )
}

export default App