import { useState, useEffect } from "react";
import Search from "./components/search.jsx";

const MOVIES_API = import.meta.env.VITE_MOVIES_API;
const API_URL = import.meta.env.VITE_BASE_URL;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${MOVIES_API}`
  }
};

const App = () => {
  const [search, setSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMovie = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = `${API_URL}/discover/movie?sort_by=popularity.desc`
      const res = await fetch(endpoint, API_OPTIONS);
      if (!res.ok) throw new Error("Can't find your movie");
      const data = await res.json();
      // if (data.Response === "False") {
      //   setErrorMessage(data.Error || "Something went wrong, Please try again later")
      //   setMovieList([]);
      //   return;
      // }

      setMovieList(data.results || []);
    } catch (error) {
      console.log("Error Fetching Movie data: ", error);
      setErrorMessage("Something went wrong, Please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, []);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>

          <Search searchTerm={search} setSearchTerm={setSearch} />
        </header>

        <section className="all-movies">
          <h2 className="my-5">All Movies</h2>
          {isLoading ? (
            <p className="text-white">Loading...</p>
            ) : 
          errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
            ) : (
            <ul>
              {movieList.map((movie) => (
                <p key={movie.id} className="text-white">{movie.title}</p>
              ))}
            </ul>
            )}
        </section>
      </div>
    </main>
  );
};

export default App;
