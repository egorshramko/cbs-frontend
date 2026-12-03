import Movie from "../../movie/[id]/lib/Movie";

export class MovieUtils {
    public static getMovieGenres(movie: Movie) {
        let genresString = movie.genre.join(", ");
        while (genresString.length >= 20) {
            genresString = genresString.substring(0, genresString.lastIndexOf(","));
        }
        return genresString;
    }
}