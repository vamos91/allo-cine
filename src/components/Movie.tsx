import type { MovieInterface } from "../interface/movie";
import { Link } from "react-router";
import { useStoreCounter, useStoreMovie } from "../services/store/storeProvider";

interface CardInterface{
    movieData: MovieInterface,
    isInWish: boolean
}



const Movie = ({ movieData, isInWish }: CardInterface) => {
    //const { addToFavorite } = useContext(MovieContext)
    const {addToFavorite} = useStoreMovie()
    const {counter, increment } = useStoreCounter()
    //const {counter, increment} = useContext(CounterContext)

    return (
        <div>
            <img width={250} src={'https://image.tmdb.org/t/p/w500' + movieData.poster_path} alt="" />
            <h3>{movieData.title}</h3>
            <p>Lorem ipsum dolor sit amet consectetur.</p>
            <button onClick={() => increment()} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Like<span> - {counter}</span></button>
            <button onClick={() => addToFavorite(movieData)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">{isInWish ? 'Remove from favorite' : 'Add to favorite'}</button>
            <Link to={`/${movieData.id}`}><button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Watch movie</button></Link>
        </div>
    );
};

export default Movie;
