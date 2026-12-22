import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/mainlayout";
import Home from "./pages/home";
import MovieList from "./pages/movielist";
import MovieDetail from "./pages/moviedetail";
import Watchlist from "./pages/watchlist";
import About from "./pages/about";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/film" element={<MovieList />} />
        <Route path="/film/:id" element={<MovieDetail />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/tentang" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;