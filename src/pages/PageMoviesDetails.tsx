import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import { getMovieById } from '../services/api/movies';
import type { MovieInterface } from '../interface/movie';

const PageMoviesDetails = () => {

    const { id } = useParams()
    const [movieInfos, setMovieInfos] = useState<MovieInterface>()

    useEffect(() => {
        const getMovie = async () => {
            const movie = await getMovieById(id)
            console.log('display from page Detail component', movie)
            setMovieInfos(movie)
        }
        getMovie()
    }, [id])

    return (
        <div>
            <div className="max-w-sm mx-auto bg-white shadow-md rounded-lg overflow-hidden">
                <img
                    className="w-full h-full object-cover"
                    src={'https://image.tmdb.org/t/p/w500' + movieInfos.poster_path}
                    alt={movieInfos.title}
                />
                <div className="p-4">
                    <h2 className="text-xl font-bold text-gray-800">{movieInfos.title}</h2>
                    <p className="mt-2 text-gray-600">{movieInfos.overview}</p>
                </div>
            </div>
        </div>
    );
};

export default PageMoviesDetails;