import BackButton from "@/app/(application)/components/BackButton";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import DetailedSessionInformation from "./header/DetailedSessionInformation";
import SeatSelectionPageHeader from "./header/SeatSelectionPageHeader";
import { Box } from "@mui/material";
import HallSchemeWrapper from "./hall-scheme/HallSchemeWrapper";

export default function SeatSelectionPageWrapper({
  id
} : {
  id: number
}) {

  const sessionFullData = {
    movie: {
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
    },
    sessionInfo: {
      cinema: "Победа",
      hall: "Зал 3",
      datetime: new Date("2026-12-03T15:30")
    }
  }

  return (
    <Container maxWidth="xl">
      <Box sx={{
        display: "flex",
        flexDirection: "column",
        gap: "24px"
      }}> 
        <Box sx={{
          marginTop: "24px"
        }}>
          <BackButton href={"/movies"} text={"Назад к афише"} />
        </Box>
        
        <SeatSelectionPageHeader sessionFullData={sessionFullData} />
        <HallSchemeWrapper />
      </Box>
      
    </Container>
    
  );

}