import MovieCard from "../components/movie_card";
import { useState , useEffect } from "react";
import {searchMovies , getPopularMovies} from "../services/api.js";
import "../css/Home.css";
function Home() {
  const [searchQuery , setSearchQuery] = useState(""); // anytime state is changed the return component is re rendered
  const[movies , setMovies] = useState([]);
  const[error , setError] =useState(null);
  const[loading , setLoading]=useState(true)
  useEffect(() => {
    const loadPopularmovies = async () => {
        try{
          const popularMovies = await getPopularMovies()
          setMovies(popularMovies)
        }catch(err){
          console.log(err)
          setError("failed to load movies");
        }
        finally{
          setLoading(false)
        }
      }
      loadPopularmovies()
    },[])
  // const movies = [
  // { id: 1, title: "John Wick", release_date: "2020", url: "#" },
  // { id: 2, title: "Dragon Ball Z", release_date: "2022", url: "#" },
  // { id: 3, title: "How to Train Your Dragon", release_date: "2025", url: "#" },
  // ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) return
    if(loading)return
    setLoading(true)
    try{
      const searchResults = await searchMovies(searchQuery)
      setMovies(searchResults)
      setError(null)
    }catch(err){
      console.log(err)
      setError("Failed to search movies...")
    }
    finally{
      setLoading(false)
    }
    setSearchQuery("");
  };

  return (
    <>
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input 
          type="text" 
          placeholder="search for movies..."  
          className="search-input" 
          value={searchQuery}
          onChange={(e)=>setSearchQuery(e.target.value)}/>
  <button type="submit" className="search-button">Search</button>
      </form>
      {error &&  <div className="error-message">{error}</div>}
      {loading ? <div className="loading">Loading....</div> : 
      <div className="movies-grid">
        {movies.map((movie) => (
          movie.title.toLowerCase().startsWith(searchQuery) && 
            <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
      }
    </div>
    </>
  );
}

export default Home
