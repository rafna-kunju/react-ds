import './App.css'
import Home from './pages/Home';
import Login from './pages/Login';
import Movies from './pages/Movies';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Signup from './pages/Signup';
import Search from './pages/Search';
import TvShows from './pages/TvShows';
import Trending from './pages/Trending';
import Playlist from './pages/Playlist';
import MovieDetails from './pages/MovieDetails';

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/home'  element={<Home/>}></Route>
        <Route path='/movies' element={<Movies/>}></Route>
        <Route path='/movie/:id' element={<MovieDetails/>}></Route>
        <Route path='/search' element={<Search/>}></Route>
        <Route path='/shows' element={<TvShows/>}></Route>
        <Route path='/trending' element={<Trending/>}></Route>
        <Route path='/playlist' element={<Playlist/>}></Route>
        <Route path='/mylist' element={<Playlist/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
