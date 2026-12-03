import BackButton from "@/app/(application)/components/BackButton";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function SeatSelectionPageWrapper({
  id
} : {
  id: number
}) {

  return (
    <Container sx={{
      marginTop: "24px"
    }} maxWidth="xl">
      <BackButton href={ "/movies" } text={ "Назад к афише" } />
      <Typography
        sx={{
          fontSize: "32px",
          fontWeight: 700,
          my: "12px"
        }}
        variant="h1"
      >
        Выберите места
      </Typography>
      
    </Container>
    
  );

}