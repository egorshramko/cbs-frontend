import SessionsMoviePoster from "@/app/(application)/movie/[id]/components/SessionsMoviePoster";
import Box from "@mui/material/Box";
import DetailedSessionInformation from "./DetailedSessionInformation";
import { SessionData } from "../../lib/SessionData";

export default function SeatSelectionPageHeader({
  sessionFullData
} : {
  sessionFullData: SessionData
}) {

  return (
    <Box sx={{
      display: "flex",
      gap: "24px",
      width: "100%"
    }}>
      <SessionsMoviePoster posterUrl={ sessionFullData.movie.imageUrl } />
      <DetailedSessionInformation sessionFullInformation={ sessionFullData } />
    </Box>
  );
}