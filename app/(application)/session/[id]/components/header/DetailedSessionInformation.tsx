import MovieTextInformation from "@/app/(application)/movie/[id]/components/MovieTextInformation";
import Box from "@mui/material/Box";
import SessionInfo from "../metainf/SessionInfo";
import { Divider } from "@mui/material";

export default function DetailedSessionInformation() {
  return (
    <Box sx = {{
      display: "flex",
      flexDirection: "column",
      gap: "20px"
    }}>
      <MovieTextInformation 
        movie={ {
          id: "1",
          imageUrl: "/temp-poster.png",
          name: "Название фильма",
          genre: ["жанр 1", "жанр 2", "жанр 3"],
          country: "Страна",
          duration: {
            hours: 1, 
            minutes: 30
          },
          ageLimit: 16,
          releaseDate: new Date("2026-08-27"),
          cinemas: []
        } } 
        singleLineInformation
      />
      <Divider orientation="horizontal" flexItem />
      <SessionInfo sessionInfo={ {
        cinema: "Победа",
        hall: "Зал 3",
        datetime: new Date("2026-12-03T15:30")
      } } />
      <Divider orientation="horizontal" flexItem />
    </Box>
  );
}