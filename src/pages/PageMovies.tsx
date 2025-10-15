import Movie from "../components/Movie";
import type { MovieInterface } from "../interface/movie";

import { getMovies } from "../services/api/movies";
import { useQuery } from "@tanstack/react-query";
import { useStoreMovie } from "../services/store/storeProvider";

const PageMovies = () => {
    //const movieList = data from API !
    //const { movieList } = useContext(MovieContext)
    const {movieList} = useStoreMovie()
    //const [moviesBDD, setMoviesBDD] = useState<MovieInterface[]>([])

    // useEffect(() => {
    //     const getData = async () => {
    //         const movies = await getMovies()
    //         console.log('movie from PageMovies', movies)
    //         setMoviesBDD(movies)
    //     }
    //    getData()
    // }, [])

   //GET request
    const {data, isLoading, isError, refetch, error } = useQuery({
        queryKey: ['movies'],
        queryFn: () => getMovies(),
        staleTime: 10000,
        enabled: true
    })
    
    return (
        <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
            {isLoading && <span>Loading...</span>}
            {isError && <span>ERROR !!! {error.message}</span>}
            {
                data && data.map((movie: MovieInterface) => {
                    let isWish = false
                    const response = movieList.find((item) => item.id === movie.id)
                    if (response) {
                        isWish = true
                    }
                   return <Movie movieData={movie} isInWish={isWish} />
                }   
                )
            }
            <button onClick={() => refetch()}>fetch data</button>
        </div>
    );
};

export default PageMovies;