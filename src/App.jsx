import react from 'react'
import search from "./components/search.jsx";
import {useDebounce} from "react-use";
import {useState, useEffect} from "react";
import Search from "./components/search.jsx";
import MovieCard from "./components/movieCard.jsx";
import {updateSearchCount} from "./components/appwrite.js";
const API_BASE_URL='https://api.themoviedb.org/3';
const API_KEY=import.meta.env.VITE_TMDB_API;
const API_OPTIONS = {
    method: 'GET',
    headers:{
        Accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`,

    }

}

const App =  ()=> {
    const [searchterm,setSearchterm] = useState ('')
    const [errormessage, seterrormessage] = useState('')
    const [loading, setLoading] = useState(false)
    const[movielist, setMovielist] = useState([])
    const [usedebouncesearchterm, setUsedebouncesearchterm] = useState('')

       useDebounce(()=> setUsedebouncesearchterm(searchterm),500,[searchterm])
    const moviefinder = async ( query ='') => {
        setLoading(true);
        seterrormessage('');

        try {
            const endpoint = query
                ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
                : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

            const response = await fetch(endpoint, API_OPTIONS);

            if (!response.ok) {
                throw new Error('Failed to fetch movie data');
            }

            const data = await response.json();
            console.log("Fetched movies:", data); // 🔍 Optional check

            setMovielist(data.results); // ✅ correct key

            if(query && data.results.length > 0){
                await updateSearchCount(query,data.results[0]);

            }
        } catch (error) {
            console.error(`Error ${error.message}`);
            seterrormessage('Error fetching movies');
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        moviefinder(usedebouncesearchterm);
    }, [usedebouncesearchterm]);




    return (

    <main>


    <div className="pattern" />
        <div className="wrapper">
            <img src="./hero-img.png" alt="hero banner" />
         <header>
             <h1>ENJOY <span className = "text-gradient"> MOVIES</span> OF YOUR CHOICE!</h1>
             <Search searchterm={searchterm} setsearchterm={setSearchterm}/>
         </header>

            <section className='all-movies'>
                <h2 className='mt-[40px]'>ALL MOVIES</h2>
                <ul>
                {loading ? (
                    <p>Loading...</p>
                ) : errormessage ? (
                    <p className='text-red-500'>{errormessage}</p>
                ) : (
                    movielist.map((movie) => (
                        <MovieCard key={movie.id} movie={movie}/>
                    ))
                )}
                </ul>
            </section>


    </div>
    </main>
)

}
export default App;
