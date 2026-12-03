import { Box, Typography } from "@mui/material";
import AdditionalMovieInformationMarker from "./AdditionalMovieInformationMarker";
import Movie from "../lib/Movie";
import { genres } from "@/app/(application)/movies/lib/genres";
import { MovieUtils } from "@/app/(application)/lib/utils/MovieUtils";

function MovieExternalInformation({
  movie,
  singleLineInformation
} : {
  movie: Movie,
  singleLineInformation?: boolean
}) {

  if (!!singleLineInformation) {
    return (
      <Box>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "14px",
            paddingY: "2px",
            opacity: "70%"
          }}
        >
          {MovieUtils.getMovieGenres(movie)} &bull; {movie.duration?.hours + " ч " + movie.duration?.minutes + " мин"} &bull; {movie.country} &bull; {movie.releaseDate.getFullYear()} &bull; {movie.ageLimit + "+"}
        </Typography>
      </Box>
    );
  }
  else {
    return (
      <Box>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: "14px",
            paddingY: "2px",
            opacity: "70%"
          }}
        >
          { MovieUtils.getMovieGenres(movie) } &bull; {movie.duration?.hours + " ч " + movie.duration?.minutes + " мин"}
        </Typography>
        <Typography sx={{
          fontWeight: 400,
          fontSize: "14px",
          paddingY: "2px",
          opacity: "70%"
        }}>
          {movie.country} &bull; {movie.releaseDate.getFullYear()}
        </Typography>
        <Box sx={{
          display: "flex",
          gap: "10px"
        }}>

          <AdditionalMovieInformationMarker text={movie.ageLimit + "+"} />

        </Box>
      </Box>
    );
  }

}

export default function MovieTextInformation({
  movie,
  singleLineInformation
} : {
  movie: Movie,
  singleLineInformation?: boolean
}) {

  return (
    <Box>
      <Typography sx={{
        fontWeight: 600,
        fontSize: "22px",
        paddingY: "5px"
      }} variant="h5">
        { movie.name }
      </Typography>
      <MovieExternalInformation movie={ movie } singleLineInformation={ singleLineInformation } />
    </Box>
  );
}