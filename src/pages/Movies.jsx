
import './movies.css'
// import moviesm1 from "../assets/moviesm1.webp";
import moviesm1png from "../assets/moviesm1png.png";
import plusicon from "../assets/add-circle-line.svg";
import thumb from "../assets/thumb-up-line.svg";
import MovieCard from '../components/MovieCard';


function Movies() {
  return (
    <div className="m-section">  
    <div className="m-hero">
      <img src={moviesm1png} alt="" />
      <div className="m-hero-button">
        <button className="play">Play</button>
        <div className="special">
        <button><img src={plusicon} alt="" /> </button>
        <button><img src={thumb} alt="" /> </button>
        </div>
      </div>
    </div>
    <div className="content">
      <div className="side1">
        <p>
          Season 1 of the South Korean survival horror series All of Us Are Dead
           on Netflix follows a group of high school students trapped at the center of a sudden,
          catastrophic zombie outbreak.
        </p>
      </div>
      <div className="side2">
        <div className="cast">
          <h1>Cast:  </h1><p>• Park Ji-hu as Nam On-jo
          • Yoon Chan-young as Lee Cheong-san
          • Cho Yi-hyun as Choi Nam-ra
          • Park Solomon (Lomon) as Lee Su-hyeok
          • Yoo In-soo as Yoon Gwi-nam
          • Lee Yoo-mi as Lee Na-yeon
          • Kim Byung-chul as Lee Byeong-chan
          • Lee Kyu-hyung as Song Jae-ik
          • Jeon Bae-soo as Nam So-ju </p>
        </div>
        <div className="genre">
          <h1>Genre </h1><p>• Horror / Zombie Horror
        • Action & Thriller
        • Coming-of-Age / Teen Drama
        • Survival
        • K-Drama</p>
        </div>
      </div>
    </div>
    <MovieCard/>
    </div>

  )
}

export default Movies