import type { MovieInterface } from '../interface/movie';
import Movie from '../components/Movie';
import { useStoreMovie } from '../services/store/storeProvider';

const PageMyList = () => {
    //const {movieList} = useContext(MovieContext)
    const {movieList} = useStoreMovie()
    return (
          <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
            {
                movieList && movieList.map((movie: MovieInterface) => (
                    <Movie movieData={movie} isInWish={true}/>
                ))
            }
        </div>
    );
};

export default PageMyList;