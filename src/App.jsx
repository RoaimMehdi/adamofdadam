import { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Layout from './components/Layout';
import Home from './pages/Home';
import Characters from './pages/Characters';
import Book from './pages/Book';
import About from './pages/About';
import Bio from './pages/Bio';
import Blog from './pages/Blog';
import ReadingChildren from './pages/ReadingChildren';
import PressRelease from './pages/PressRelease';
import Gallery from './pages/Gallery';
import LetsDraw from './pages/LetsDraw';
import LetsFight from './pages/LetsFight';
import Contact from './pages/Contact';
import Shop from './pages/Shop';
import './index.css';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      <CustomCursor />
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="characters" element={<Characters />} />
            <Route path="book" element={<Book />} />
            <Route path="about" element={<About />} />
            <Route path="bio" element={<Bio />} />
            <Route path="blog" element={<Blog />} />
            <Route path="reading-and-children" element={<ReadingChildren />} />
            <Route path="press-release" element={<PressRelease />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="lets-draw" element={<LetsDraw />} />
            <Route path="lets-fight" element={<LetsFight />} />
            <Route path="contact" element={<Contact />} />
            <Route path="shop" element={<Shop />} />
          </Route>
        </Routes>
        {/* Loader on top — page renders underneath while it plays */}
        {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </Router>
    </>
  );
}

export default App;
